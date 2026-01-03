import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCreateLead } from "@/hooks/useLeads";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import confetti from "canvas-confetti";

const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(11, "Valid phone required").max(20),
  email: z.string().trim().min(1, "Email is required").email("Invalid email").max(255),
  message: z.string().trim().max(1000).optional(),
});

interface LeadFormProps {
  selectedPlan?: string;
  onSuccess?: () => void;
}

const LeadForm = ({ selectedPlan, onSuccess }: LeadFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const createLead = useCreateLead();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    const result = leadSchema.safeParse({ name, phone, email, message });
    
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await createLead.mutateAsync({
        name: result.data.name,
        phone: result.data.phone,
        email: result.data.email || null,
        message: result.data.message || null,
        selected_plan: selectedPlan || null,
        source: "website",
        status: "new",
      });
      
      // Send email notification (fire and forget)
      supabase.functions.invoke("send-lead-notification", {
        body: {
          name: result.data.name,
          phone: result.data.phone,
          email: result.data.email || undefined,
          message: result.data.message || undefined,
          selected_plan: selectedPlan || undefined,
        },
      }).catch((err) => console.error("Email notification failed:", err));
      
      // Fire confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B'],
      });
      
      // Second burst for extra effect
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#8B5CF6', '#06B6D4', '#10B981'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#8B5CF6', '#06B6D4', '#10B981'],
        });
      }, 150);
      
      toast.success("ধন্যবাদ! আমরা শীঘ্রই যোগাযোগ করব।");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      onSuccess?.();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Input
          placeholder="আপনার নাম *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={errors.name ? "border-destructive" : ""}
        />
        {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
      </div>
      
      <div>
        <Input
          placeholder="ফোন নম্বর *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={errors.phone ? "border-destructive" : ""}
        />
        {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
      </div>
      
      <div>
        <Input
          placeholder="ইমেইল *"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
      </div>
      
      <div>
        <Textarea
          placeholder="আপনার প্রয়োজন সম্পর্কে বলুন..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
        />
      </div>
      
      <Button 
        type="submit" 
        variant="hero" 
        className="w-full"
        disabled={createLead.isPending}
      >
        {createLead.isPending ? "Submitting..." : "বুকিং রিকোয়েস্ট পাঠান"}
      </Button>
    </form>
  );
};

export default LeadForm;
