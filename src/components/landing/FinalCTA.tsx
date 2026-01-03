import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, X, Gift, Globe, Calendar, Zap } from "lucide-react";
import LeadForm from "./LeadForm";

const FinalCTA = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      
      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/20 border border-destructive/40 mb-6">
            <Zap className="w-4 h-4 text-destructive" />
            <span className="text-destructive font-semibold text-sm">Limited Time Offer</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-bold mb-6 leading-tight text-foreground">
            জানুয়ারি মাসের মধ্যে বুক করুন—
            <br />
            <span className="gradient-text">১২ মাস ফ্রি ম্যানেজমেন্ট নিশ্চিত করুন</span>
          </h2>
          
          <p className="text-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Slots limited, কারণ আমরা একই সাথে নির্দিষ্ট সংখ্যক প্রজেক্টই হ্যান্ডেল করতে পারি।
          </p>

          {/* Bonuses summary */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/40">
              <Gift className="w-4 h-4 text-accent" />
              <span className="text-accent font-medium text-sm">First 15: Free Landing Page</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/40">
              <Globe className="w-4 h-4 text-primary" />
              <span className="text-primary font-medium text-sm">Pro/Enterprise: Domain+Hosting FREE</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="xl" 
              className="gap-3"
              onClick={() => setShowForm(true)}
            >
              <MessageCircle className="w-5 h-5" />
              এখনই বুক করুন
            </Button>
            <Button 
              variant="call" 
              size="xl" 
              className="gap-3"
              onClick={() => window.open("tel:+8801333599959")}
            >
              <Phone className="w-5 h-5" />
              কল করুন
            </Button>
          </div>

          {/* Validity badge */}
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-foreground font-medium">অফারটা ভ্যালিড: Jan 1–31, 2026</span>
          </div>
          
          {/* Expiry warning */}
          <p className="text-foreground/60 text-sm mt-4">
            ৩১ জানুয়ারির পর এগুলো আর অন্তর্ভুক্ত থাকবে না।
          </p>
        </div>
      </div>

      {/* Lead Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowForm(false)}
          />
          <div className="relative w-full max-w-md glass-card p-6 md:p-8 animate-fade-in">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-foreground">বুকিং রিকোয়েস্ট</h3>
              <p className="text-sm text-foreground/60 mt-2">
                আপনার তথ্য দিন, আমরা শীঘ্রই যোগাযোগ করব
              </p>
            </div>

            <LeadForm onSuccess={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </section>
  );
};

export default FinalCTA;
