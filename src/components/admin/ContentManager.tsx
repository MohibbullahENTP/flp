import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSiteSettings, useUpdateSiteSetting, FAQItem, ProcessStep, DeliverableItem } from "@/hooks/useSiteSettings";
import { toast } from "sonner";
import { Save, Plus, Trash2 } from "lucide-react";
import ImageUploader from "./ImageUploader";

const ContentManager = () => {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSetting = useUpdateSiteSetting();

  // Hero settings
  const [heroHeadline, setHeroHeadline] = useState("");
  const [heroSubheadline, setHeroSubheadline] = useState("");
  const [heroCtaText, setHeroCtaText] = useState("");
  const [heroBgImage, setHeroBgImage] = useState("");

  // FAQ settings
  const [faqItems, setFaqItems] = useState<FAQItem[]>([]);

  // Process settings
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>([]);

  // Deliverables settings
  const [deliverableItems, setDeliverableItems] = useState<DeliverableItem[]>([]);

  // Footer settings
  const [footerCopyright, setFooterCopyright] = useState("");
  const [footerAddress, setFooterAddress] = useState("");
  const [footerHours, setFooterHours] = useState("");

  useEffect(() => {
    if (settings) {
      setHeroHeadline(settings.hero?.headline || "");
      setHeroSubheadline(settings.hero?.subheadline || "");
      setHeroCtaText(settings.hero?.cta_text || "");
      setHeroBgImage(settings.hero?.bg_image || "");
      setFaqItems(settings.faq?.items || []);
      setProcessSteps(settings.process?.steps || []);
      setDeliverableItems(settings.deliverables?.items || []);
      setFooterCopyright(settings.footer?.copyright || "");
      setFooterAddress(settings.footer?.address || "");
      setFooterHours(settings.footer?.hours || "");
    }
  }, [settings]);

  const handleSaveHero = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "hero",
        value: { 
          headline: heroHeadline, 
          subheadline: heroSubheadline, 
          cta_text: heroCtaText, 
          bg_image: heroBgImage 
        },
      });
      toast.success("Hero settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  const handleSaveFAQ = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "faq",
        value: { items: faqItems },
      });
      toast.success("FAQ saved");
    } catch {
      toast.error("Failed to save FAQ");
    }
  };

  const handleSaveProcess = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "process",
        value: { steps: processSteps },
      });
      toast.success("Process steps saved");
    } catch {
      toast.error("Failed to save process");
    }
  };

  const handleSaveDeliverables = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "deliverables",
        value: { items: deliverableItems },
      });
      toast.success("Deliverables saved");
    } catch {
      toast.error("Failed to save deliverables");
    }
  };

  const handleSaveFooter = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "footer",
        value: { copyright: footerCopyright, address: footerAddress, hours: footerHours },
      });
      toast.success("Footer settings saved");
    } catch {
      toast.error("Failed to save footer");
    }
  };

  const addFAQItem = () => {
    setFaqItems([...faqItems, { question: "", answer: "" }]);
  };

  const removeFAQItem = (index: number) => {
    setFaqItems(faqItems.filter((_, i) => i !== index));
  };

  const updateFAQItem = (index: number, field: keyof FAQItem, value: string) => {
    const updated = [...faqItems];
    updated[index] = { ...updated[index], [field]: value };
    setFaqItems(updated);
  };

  const addProcessStep = () => {
    setProcessSteps([...processSteps, { title: "", description: "" }]);
  };

  const removeProcessStep = (index: number) => {
    setProcessSteps(processSteps.filter((_, i) => i !== index));
  };

  const updateProcessStep = (index: number, field: keyof ProcessStep, value: string) => {
    const updated = [...processSteps];
    updated[index] = { ...updated[index], [field]: value };
    setProcessSteps(updated);
  };

  const addDeliverable = () => {
    setDeliverableItems([...deliverableItems, { icon: "Package", title: "", description: "", highlight: false }]);
  };

  const removeDeliverable = (index: number) => {
    setDeliverableItems(deliverableItems.filter((_, i) => i !== index));
  };

  const updateDeliverable = (index: number, field: keyof DeliverableItem, value: string | boolean) => {
    const updated = [...deliverableItems];
    updated[index] = { ...updated[index], [field]: value };
    setDeliverableItems(updated);
  };

  if (isLoading) {
    return <p className="text-muted-foreground">Loading content settings...</p>;
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Hero Section</CardTitle>
          <CardDescription>Main landing page hero content</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="heroHeadline">Headline</Label>
            <Input 
              id="heroHeadline" 
              value={heroHeadline} 
              onChange={(e) => setHeroHeadline(e.target.value)} 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="heroSubheadline">Subheadline</Label>
            <Textarea 
              id="heroSubheadline" 
              value={heroSubheadline} 
              onChange={(e) => setHeroSubheadline(e.target.value)}
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="heroCtaText">CTA Button Text</Label>
            <Input 
              id="heroCtaText" 
              value={heroCtaText} 
              onChange={(e) => setHeroCtaText(e.target.value)} 
            />
          </div>
          <ImageUploader
            label="Hero Background Image"
            value={heroBgImage}
            onChange={setHeroBgImage}
            folder="hero"
          />
          <Button onClick={handleSaveHero} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Hero
          </Button>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>FAQ Section</CardTitle>
          <CardDescription>Frequently asked questions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="p-4 border border-border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-muted-foreground">Q{index + 1}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeFAQItem(index)}
                  className="text-destructive h-6 w-6"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="Question"
                value={item.question}
                onChange={(e) => updateFAQItem(index, "question", e.target.value)}
              />
              <Textarea
                placeholder="Answer"
                value={item.answer}
                onChange={(e) => updateFAQItem(index, "answer", e.target.value)}
                rows={2}
              />
            </div>
          ))}
          <Button variant="outline" onClick={addFAQItem} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add FAQ Item
          </Button>
          <Button onClick={handleSaveFAQ} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save FAQ
          </Button>
        </CardContent>
      </Card>

      {/* Process Steps */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Process Steps</CardTitle>
          <CardDescription>Timeline steps shown on landing page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {processSteps.map((step, index) => (
            <div key={index} className="p-4 border border-border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeProcessStep(index)}
                  className="text-destructive h-6 w-6"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="Step title"
                value={step.title}
                onChange={(e) => updateProcessStep(index, "title", e.target.value)}
              />
              <Input
                placeholder="Step description"
                value={step.description}
                onChange={(e) => updateProcessStep(index, "description", e.target.value)}
              />
            </div>
          ))}
          <Button variant="outline" onClick={addProcessStep} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Step
          </Button>
          <Button onClick={handleSaveProcess} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Process
          </Button>
        </CardContent>
      </Card>

      {/* Deliverables */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Deliverables</CardTitle>
          <CardDescription>What's included in the service</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {deliverableItems.map((item, index) => (
            <div key={index} className="p-4 border border-border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-muted-foreground">Item {index + 1}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeDeliverable(index)}
                  className="text-destructive h-6 w-6"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                value={item.title}
                onChange={(e) => updateDeliverable(index, "title", e.target.value)}
                placeholder="Title"
              />
              <Input
                value={item.description}
                onChange={(e) => updateDeliverable(index, "description", e.target.value)}
                placeholder="Description"
              />
            </div>
          ))}
          <Button variant="outline" onClick={addDeliverable} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Deliverable
          </Button>
          <Button onClick={handleSaveDeliverables} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Deliverables
          </Button>
        </CardContent>
      </Card>

      {/* Footer Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Footer Settings</CardTitle>
          <CardDescription>Footer content and information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="footerCopyright">Copyright Text</Label>
            <Input 
              id="footerCopyright" 
              value={footerCopyright} 
              onChange={(e) => setFooterCopyright(e.target.value)} 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="footerAddress">Address</Label>
            <Input 
              id="footerAddress" 
              value={footerAddress} 
              onChange={(e) => setFooterAddress(e.target.value)} 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="footerHours">Business Hours</Label>
            <Input 
              id="footerHours" 
              value={footerHours} 
              onChange={(e) => setFooterHours(e.target.value)} 
            />
          </div>
          <Button onClick={handleSaveFooter} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Footer
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentManager;
