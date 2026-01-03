import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Save, X, Plus, Trash2, GripVertical } from "lucide-react";
import { 
  useSiteSettings, 
  useUpdateSiteSetting,
  HeroSettings,
  FAQItem,
  ProcessStep,
  DeliverableItem,
  PainPoint,
  TrustPoint,
  ManagementItem,
  PricingPlan,
} from "@/hooks/useSiteSettings";
import { toast } from "sonner";
import ImageUploader from "../ImageUploader";

interface EditorPropertiesPanelProps {
  selectedSection: string | null;
  onClose: () => void;
}

const ICON_OPTIONS = [
  "ShoppingCart", "Upload", "CreditCard", "Search", "Smartphone", "BarChart3", 
  "Package", "Settings", "AlertTriangle", "Plug", "Shield", "Star", 
  "FileCheck", "HeadphonesIcon", "Gift", "Target", "Check", "X",
  "MessageCircle", "Phone", "Calendar", "Zap", "Globe", "Users"
];

const EditorPropertiesPanel = ({ selectedSection, onClose }: EditorPropertiesPanelProps) => {
  const { data: settings } = useSiteSettings();
  const updateSetting = useUpdateSiteSetting();

  // Hero state
  const [heroData, setHeroData] = useState<HeroSettings>({
    headline: "",
    subheadline: "",
    cta_text: "",
    bg_image: "",
  });

  // FAQ state
  const [faqItems, setFaqItems] = useState<FAQItem[]>([]);

  // Process state
  const [processData, setProcessData] = useState({
    badge: "প্রক্রিয়া",
    title: "কিভাবে কাজ হয়",
    subtitle: "",
    steps: [] as ProcessStep[],
  });

  // Deliverables state
  const [deliverablesData, setDeliverablesData] = useState({
    badge: "ডেলিভারেবলস",
    title: "আপনি যা যা পাচ্ছেন",
    subtitle: "সব প্ল্যানে বেসিকভাবে থাকবে",
    items: [] as DeliverableItem[],
  });

  // Problem state
  const [problemData, setProblemData] = useState({
    badge: "সমস্যা",
    title: "ওয়েবসাইট বানানো নয়—",
    titleHighlight: "ওয়েবসাইট চালানোই আসল সমস্যা",
    description: "",
    solutionTitle: "সমাধান",
    solutionText: "",
    painPoints: [] as PainPoint[],
  });

  // Trust state
  const [trustData, setTrustData] = useState({
    badge: "কেন আমরা",
    title: "কেন",
    titleHighlight: "Funneldot™",
    description: "",
    whyOfferTitle: "কেন এই অফার?",
    whyOfferText: "",
    brandName: "Funneldot™",
    brandTagline: "eCommerce Solutions",
    trustPoints: [] as TrustPoint[],
  });

  // Management state
  const [managementData, setManagementData] = useState({
    badge: "ম্যানেজমেন্ট ডিটেইলস",
    title: "১২ মাস ফ্রি ম্যানেজমেন্ট মানে কী?",
    subtitle: "আপনার চিন্তা কমাতে এবং ব্যবসায় ফোকাস করতে সাহায্য করতে",
    included: [] as ManagementItem[],
    notIncluded: [] as ManagementItem[],
  });

  // Pricing state
  const [pricingData, setPricingData] = useState({
    title: "প্যাকেজ ও প্রাইসিং",
    subtitle: "(January 2026 Launch Offer)",
    validityText: "Valid: Jan 1–31, 2026",
    bonuses: {
      management: "12 Months FREE Management",
      landingPage: "Free Landing Page Setup",
      domainHosting: "1 Year Domain + Hosting FREE",
      deadline: "Jan 31, 2026 পরে bonuses থাকবে না",
    },
    plans: [] as PricingPlan[],
  });

  // FinalCTA state
  const [finalctaData, setFinalctaData] = useState({
    badge: "Limited Time Offer",
    title: "জানুয়ারি মাসের মধ্যে বুক করুন—",
    titleHighlight: "১২ মাস ফ্রি ম্যানেজমেন্ট নিশ্চিত করুন",
    subtitle: "Slots limited, কারণ আমরা একই সাথে নির্দিষ্ট সংখ্যক প্রজেক্টই হ্যান্ডেল করতে পারি।",
    ctaText: "এখনই বুক করুন",
    callText: "কল করুন",
    validityText: "অফারটা ভ্যালিড: Jan 1–31, 2026",
    expiryWarning: "৩১ জানুয়ারির পর এগুলো আর অন্তর্ভুক্ত থাকবে না।",
    bonuses: {
      landingPage: "First 15: Free Landing Page",
      domainHosting: "Pro/Enterprise: Domain+Hosting FREE",
    },
  });

  useEffect(() => {
    if (settings) {
      // Hero
      if (settings.hero) {
        setHeroData(settings.hero);
      }
      // FAQ
      if (settings.faq?.items) {
        setFaqItems(settings.faq.items);
      }
      // Process
      if (settings.process) {
        setProcessData({
          badge: settings.process.badge || "প্রক্রিয়া",
          title: settings.process.title || "কিভাবে কাজ হয়",
          subtitle: settings.process.subtitle || "",
          steps: settings.process.steps || [],
        });
      }
      // Deliverables
      if (settings.deliverables) {
        setDeliverablesData({
          badge: settings.deliverables.badge || "ডেলিভারেবলস",
          title: settings.deliverables.title || "আপনি যা যা পাচ্ছেন",
          subtitle: settings.deliverables.subtitle || "সব প্ল্যানে বেসিকভাবে থাকবে",
          items: settings.deliverables.items || [],
        });
      }
      // Problem
      if (settings.problem) {
        setProblemData({
          badge: settings.problem.badge || "সমস্যা",
          title: settings.problem.title || "",
          titleHighlight: settings.problem.titleHighlight || "",
          description: settings.problem.description || "",
          solutionTitle: settings.problem.solutionTitle || "সমাধান",
          solutionText: settings.problem.solutionText || "",
          painPoints: settings.problem.painPoints || [],
        });
      }
      // Trust
      if (settings.trust) {
        setTrustData({
          badge: settings.trust.badge || "কেন আমরা",
          title: settings.trust.title || "",
          titleHighlight: settings.trust.titleHighlight || "",
          description: settings.trust.description || "",
          whyOfferTitle: settings.trust.whyOfferTitle || "",
          whyOfferText: settings.trust.whyOfferText || "",
          brandName: settings.trust.brandName || "",
          brandTagline: settings.trust.brandTagline || "",
          trustPoints: settings.trust.trustPoints || [],
        });
      }
      // Management
      if (settings.management) {
        setManagementData({
          badge: settings.management.badge || "",
          title: settings.management.title || "",
          subtitle: settings.management.subtitle || "",
          included: settings.management.included || [],
          notIncluded: settings.management.notIncluded || [],
        });
      }
      // Pricing
      if (settings.pricing) {
        setPricingData({
          title: settings.pricing.title || "প্যাকেজ ও প্রাইসিং",
          subtitle: settings.pricing.subtitle || "",
          validityText: settings.pricing.validityText || "",
          bonuses: settings.pricing.bonuses || pricingData.bonuses,
          plans: settings.pricing.plans || [],
        });
      }
      // FinalCTA
      if (settings.finalcta) {
        setFinalctaData({
          badge: settings.finalcta.badge || "",
          title: settings.finalcta.title || "",
          titleHighlight: settings.finalcta.titleHighlight || "",
          subtitle: settings.finalcta.subtitle || "",
          ctaText: settings.finalcta.ctaText || "",
          callText: settings.finalcta.callText || "",
          validityText: settings.finalcta.validityText || "",
          expiryWarning: settings.finalcta.expiryWarning || "",
          bonuses: settings.finalcta.bonuses || finalctaData.bonuses,
        });
      }
    }
  }, [settings]);

  const handleSave = async () => {
    try {
      switch (selectedSection) {
        case "hero":
          await updateSetting.mutateAsync({ key: "hero", value: heroData as unknown as Record<string, unknown> });
          break;
        case "faq":
          await updateSetting.mutateAsync({ key: "faq", value: { items: faqItems } });
          break;
        case "process":
          await updateSetting.mutateAsync({ key: "process", value: processData as unknown as Record<string, unknown> });
          break;
        case "deliverables":
          await updateSetting.mutateAsync({ key: "deliverables", value: deliverablesData as unknown as Record<string, unknown> });
          break;
        case "problem":
          await updateSetting.mutateAsync({ key: "problem", value: problemData as unknown as Record<string, unknown> });
          break;
        case "trust":
          await updateSetting.mutateAsync({ key: "trust", value: trustData as unknown as Record<string, unknown> });
          break;
        case "management":
          await updateSetting.mutateAsync({ key: "management", value: managementData as unknown as Record<string, unknown> });
          break;
        case "pricing":
          await updateSetting.mutateAsync({ key: "pricing", value: pricingData as unknown as Record<string, unknown> });
          break;
        case "finalcta":
          await updateSetting.mutateAsync({ key: "finalcta", value: finalctaData as unknown as Record<string, unknown> });
          break;
      }
      toast.success("Changes saved successfully!");
    } catch {
      toast.error("Failed to save changes");
    }
  };

  if (!selectedSection) {
    return (
      <div className="w-80 bg-card border-l border-border h-full flex items-center justify-center p-6">
        <p className="text-muted-foreground text-center text-sm">
          Select a section from the sidebar to edit its properties
        </p>
      </div>
    );
  }

  const renderHeroProperties = () => (
    <Accordion type="multiple" defaultValue={["content", "media"]} className="space-y-2">
      <AccordionItem value="content" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Content</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Headline</Label>
            <Input
              value={heroData.headline}
              onChange={(e) => setHeroData({ ...heroData, headline: e.target.value })}
              placeholder="Main headline"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subheadline</Label>
            <Textarea
              value={heroData.subheadline}
              onChange={(e) => setHeroData({ ...heroData, subheadline: e.target.value })}
              placeholder="Supporting text"
              rows={3}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">CTA Button Text</Label>
            <Input
              value={heroData.cta_text}
              onChange={(e) => setHeroData({ ...heroData, cta_text: e.target.value })}
              placeholder="Button text"
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="media" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Media</AccordionTrigger>
        <AccordionContent className="pb-3">
          <ImageUploader
            label="Background Image"
            value={heroData.bg_image}
            onChange={(url) => setHeroData({ ...heroData, bg_image: url })}
            folder="hero"
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderFAQProperties = () => (
    <div className="space-y-3">
      {faqItems.map((item, index) => (
        <Card key={index} className="p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <GripVertical className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Q{index + 1}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-destructive"
              onClick={() => setFaqItems(faqItems.filter((_, i) => i !== index))}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          <Input
            placeholder="Question"
            value={item.question}
            onChange={(e) => {
              const updated = [...faqItems];
              updated[index] = { ...updated[index], question: e.target.value };
              setFaqItems(updated);
            }}
            className="mb-2 text-sm"
          />
          <Textarea
            placeholder="Answer"
            value={item.answer}
            onChange={(e) => {
              const updated = [...faqItems];
              updated[index] = { ...updated[index], answer: e.target.value };
              setFaqItems(updated);
            }}
            rows={2}
            className="text-sm"
          />
        </Card>
      ))}
      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => setFaqItems([...faqItems, { question: "", answer: "" }])}
      >
        <Plus className="w-3 h-3 mr-2" />
        Add Question
      </Button>
    </div>
  );

  const renderProcessProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "steps"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={processData.badge}
              onChange={(e) => setProcessData({ ...processData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={processData.title}
              onChange={(e) => setProcessData({ ...processData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subtitle</Label>
            <Input
              value={processData.subtitle}
              onChange={(e) => setProcessData({ ...processData, subtitle: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="steps" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Steps ({processData.steps.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {processData.steps.map((step, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Step {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setProcessData({
                    ...processData,
                    steps: processData.steps.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <Input
                placeholder="Title"
                value={step.title}
                onChange={(e) => {
                  const updated = [...processData.steps];
                  updated[index] = { ...updated[index], title: e.target.value };
                  setProcessData({ ...processData, steps: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Description"
                value={step.description}
                onChange={(e) => {
                  const updated = [...processData.steps];
                  updated[index] = { ...updated[index], description: e.target.value };
                  setProcessData({ ...processData, steps: updated });
                }}
                className="text-sm"
              />
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setProcessData({
              ...processData,
              steps: [...processData.steps, { title: "", description: "" }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Step
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderDeliverablesProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "items"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={deliverablesData.badge}
              onChange={(e) => setDeliverablesData({ ...deliverablesData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={deliverablesData.title}
              onChange={(e) => setDeliverablesData({ ...deliverablesData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subtitle</Label>
            <Input
              value={deliverablesData.subtitle}
              onChange={(e) => setDeliverablesData({ ...deliverablesData, subtitle: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="items" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Items ({deliverablesData.items.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {deliverablesData.items.map((item, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Item {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setDeliverablesData({
                    ...deliverablesData,
                    items: deliverablesData.items.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <select
                value={item.icon}
                onChange={(e) => {
                  const updated = [...deliverablesData.items];
                  updated[index] = { ...updated[index], icon: e.target.value };
                  setDeliverablesData({ ...deliverablesData, items: updated });
                }}
                className="w-full mb-2 p-2 text-sm rounded border bg-background"
              >
                <option value="">Select Icon</option>
                {ICON_OPTIONS.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <Input
                placeholder="Title"
                value={item.title}
                onChange={(e) => {
                  const updated = [...deliverablesData.items];
                  updated[index] = { ...updated[index], title: e.target.value };
                  setDeliverablesData({ ...deliverablesData, items: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Description"
                value={item.description}
                onChange={(e) => {
                  const updated = [...deliverablesData.items];
                  updated[index] = { ...updated[index], description: e.target.value };
                  setDeliverablesData({ ...deliverablesData, items: updated });
                }}
                className="mb-2 text-sm"
              />
              <div className="flex items-center gap-2">
                <Switch
                  checked={item.highlight}
                  onCheckedChange={(checked) => {
                    const updated = [...deliverablesData.items];
                    updated[index] = { ...updated[index], highlight: checked };
                    setDeliverablesData({ ...deliverablesData, items: updated });
                  }}
                />
                <Label className="text-xs">Highlight</Label>
              </div>
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setDeliverablesData({
              ...deliverablesData,
              items: [...deliverablesData.items, { icon: "Package", title: "", description: "", highlight: false }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Item
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderProblemProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "solution", "painpoints"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={problemData.badge}
              onChange={(e) => setProblemData({ ...problemData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={problemData.title}
              onChange={(e) => setProblemData({ ...problemData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title Highlight</Label>
            <Input
              value={problemData.titleHighlight}
              onChange={(e) => setProblemData({ ...problemData, titleHighlight: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Description</Label>
            <Textarea
              value={problemData.description}
              onChange={(e) => setProblemData({ ...problemData, description: e.target.value })}
              rows={3}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="solution" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Solution Box</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Solution Title</Label>
            <Input
              value={problemData.solutionTitle}
              onChange={(e) => setProblemData({ ...problemData, solutionTitle: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Solution Text</Label>
            <Textarea
              value={problemData.solutionText}
              onChange={(e) => setProblemData({ ...problemData, solutionText: e.target.value })}
              rows={2}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="painpoints" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Pain Points ({problemData.painPoints.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {problemData.painPoints.map((point, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Point {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setProblemData({
                    ...problemData,
                    painPoints: problemData.painPoints.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <select
                value={point.icon}
                onChange={(e) => {
                  const updated = [...problemData.painPoints];
                  updated[index] = { ...updated[index], icon: e.target.value };
                  setProblemData({ ...problemData, painPoints: updated });
                }}
                className="w-full mb-2 p-2 text-sm rounded border bg-background"
              >
                {ICON_OPTIONS.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <Input
                placeholder="Text"
                value={point.text}
                onChange={(e) => {
                  const updated = [...problemData.painPoints];
                  updated[index] = { ...updated[index], text: e.target.value };
                  setProblemData({ ...problemData, painPoints: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Subtext"
                value={point.subtext}
                onChange={(e) => {
                  const updated = [...problemData.painPoints];
                  updated[index] = { ...updated[index], subtext: e.target.value };
                  setProblemData({ ...problemData, painPoints: updated });
                }}
                className="text-sm"
              />
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setProblemData({
              ...problemData,
              painPoints: [...problemData.painPoints, { icon: "AlertTriangle", text: "", subtext: "" }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Pain Point
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderTrustProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "offer", "brand", "points"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={trustData.badge}
              onChange={(e) => setTrustData({ ...trustData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={trustData.title}
              onChange={(e) => setTrustData({ ...trustData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title Highlight</Label>
            <Input
              value={trustData.titleHighlight}
              onChange={(e) => setTrustData({ ...trustData, titleHighlight: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Description</Label>
            <Textarea
              value={trustData.description}
              onChange={(e) => setTrustData({ ...trustData, description: e.target.value })}
              rows={3}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="offer" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Why This Offer</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={trustData.whyOfferTitle}
              onChange={(e) => setTrustData({ ...trustData, whyOfferTitle: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Text</Label>
            <Textarea
              value={trustData.whyOfferText}
              onChange={(e) => setTrustData({ ...trustData, whyOfferText: e.target.value })}
              rows={3}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="brand" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Brand Box</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Brand Name</Label>
            <Input
              value={trustData.brandName}
              onChange={(e) => setTrustData({ ...trustData, brandName: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Brand Tagline</Label>
            <Input
              value={trustData.brandTagline}
              onChange={(e) => setTrustData({ ...trustData, brandTagline: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="points" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Trust Points ({trustData.trustPoints.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {trustData.trustPoints.map((point, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Point {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setTrustData({
                    ...trustData,
                    trustPoints: trustData.trustPoints.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <select
                value={point.icon}
                onChange={(e) => {
                  const updated = [...trustData.trustPoints];
                  updated[index] = { ...updated[index], icon: e.target.value };
                  setTrustData({ ...trustData, trustPoints: updated });
                }}
                className="w-full mb-2 p-2 text-sm rounded border bg-background"
              >
                {ICON_OPTIONS.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <Input
                placeholder="Title"
                value={point.title}
                onChange={(e) => {
                  const updated = [...trustData.trustPoints];
                  updated[index] = { ...updated[index], title: e.target.value };
                  setTrustData({ ...trustData, trustPoints: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Description"
                value={point.description}
                onChange={(e) => {
                  const updated = [...trustData.trustPoints];
                  updated[index] = { ...updated[index], description: e.target.value };
                  setTrustData({ ...trustData, trustPoints: updated });
                }}
                className="text-sm"
              />
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setTrustData({
              ...trustData,
              trustPoints: [...trustData.trustPoints, { icon: "Check", title: "", description: "" }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Trust Point
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderManagementProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "included", "notincluded"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={managementData.badge}
              onChange={(e) => setManagementData({ ...managementData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={managementData.title}
              onChange={(e) => setManagementData({ ...managementData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subtitle</Label>
            <Input
              value={managementData.subtitle}
              onChange={(e) => setManagementData({ ...managementData, subtitle: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="included" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Included ({managementData.included.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {managementData.included.map((item, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-accent">✓ Item {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setManagementData({
                    ...managementData,
                    included: managementData.included.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <Input
                placeholder="Text"
                value={item.text}
                onChange={(e) => {
                  const updated = [...managementData.included];
                  updated[index] = { ...updated[index], text: e.target.value };
                  setManagementData({ ...managementData, included: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Subtext"
                value={item.subtext}
                onChange={(e) => {
                  const updated = [...managementData.included];
                  updated[index] = { ...updated[index], subtext: e.target.value };
                  setManagementData({ ...managementData, included: updated });
                }}
                className="text-sm"
              />
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setManagementData({
              ...managementData,
              included: [...managementData.included, { text: "", subtext: "" }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Included Item
          </Button>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="notincluded" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Not Included ({managementData.notIncluded.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {managementData.notIncluded.map((item, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">✕ Item {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setManagementData({
                    ...managementData,
                    notIncluded: managementData.notIncluded.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <Input
                placeholder="Text"
                value={item.text}
                onChange={(e) => {
                  const updated = [...managementData.notIncluded];
                  updated[index] = { ...updated[index], text: e.target.value };
                  setManagementData({ ...managementData, notIncluded: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Subtext"
                value={item.subtext}
                onChange={(e) => {
                  const updated = [...managementData.notIncluded];
                  updated[index] = { ...updated[index], subtext: e.target.value };
                  setManagementData({ ...managementData, notIncluded: updated });
                }}
                className="text-sm"
              />
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setManagementData({
              ...managementData,
              notIncluded: [...managementData.notIncluded, { text: "", subtext: "" }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Not Included Item
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderPricingProperties = () => (
    <Accordion type="multiple" defaultValue={["header", "bonuses", "plans"]} className="space-y-2">
      <AccordionItem value="header" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Section Header</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={pricingData.title}
              onChange={(e) => setPricingData({ ...pricingData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subtitle</Label>
            <Input
              value={pricingData.subtitle}
              onChange={(e) => setPricingData({ ...pricingData, subtitle: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Validity Text</Label>
            <Input
              value={pricingData.validityText}
              onChange={(e) => setPricingData({ ...pricingData, validityText: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="bonuses" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Bonus Texts</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Management Bonus</Label>
            <Input
              value={pricingData.bonuses.management}
              onChange={(e) => setPricingData({ 
                ...pricingData, 
                bonuses: { ...pricingData.bonuses, management: e.target.value } 
              })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Landing Page Bonus</Label>
            <Input
              value={pricingData.bonuses.landingPage}
              onChange={(e) => setPricingData({ 
                ...pricingData, 
                bonuses: { ...pricingData.bonuses, landingPage: e.target.value } 
              })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Domain Hosting Bonus</Label>
            <Input
              value={pricingData.bonuses.domainHosting}
              onChange={(e) => setPricingData({ 
                ...pricingData, 
                bonuses: { ...pricingData.bonuses, domainHosting: e.target.value } 
              })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Deadline Warning</Label>
            <Input
              value={pricingData.bonuses.deadline}
              onChange={(e) => setPricingData({ 
                ...pricingData, 
                bonuses: { ...pricingData.bonuses, deadline: e.target.value } 
              })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="plans" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Plans ({pricingData.plans.length})</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          {pricingData.plans.map((plan, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-primary">{plan.name || `Plan ${index + 1}`}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() => setPricingData({
                    ...pricingData,
                    plans: pricingData.plans.filter((_, i) => i !== index)
                  })}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <Input
                  placeholder="Name"
                  value={plan.name}
                  onChange={(e) => {
                    const updated = [...pricingData.plans];
                    updated[index] = { ...updated[index], name: e.target.value };
                    setPricingData({ ...pricingData, plans: updated });
                  }}
                  className="text-sm"
                />
                <Input
                  placeholder="Tag"
                  value={plan.tag}
                  onChange={(e) => {
                    const updated = [...pricingData.plans];
                    updated[index] = { ...updated[index], tag: e.target.value };
                    setPricingData({ ...pricingData, plans: updated });
                  }}
                  className="text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <Input
                  placeholder="Regular Price"
                  value={plan.regularPrice}
                  onChange={(e) => {
                    const updated = [...pricingData.plans];
                    updated[index] = { ...updated[index], regularPrice: e.target.value };
                    setPricingData({ ...pricingData, plans: updated });
                  }}
                  className="text-sm"
                />
                <Input
                  placeholder="Offer Price"
                  value={plan.price}
                  onChange={(e) => {
                    const updated = [...pricingData.plans];
                    updated[index] = { ...updated[index], price: e.target.value };
                    setPricingData({ ...pricingData, plans: updated });
                  }}
                  className="text-sm"
                />
              </div>
              <Input
                placeholder="Best For"
                value={plan.bestFor}
                onChange={(e) => {
                  const updated = [...pricingData.plans];
                  updated[index] = { ...updated[index], bestFor: e.target.value };
                  setPricingData({ ...pricingData, plans: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="CTA Text"
                value={plan.ctaText}
                onChange={(e) => {
                  const updated = [...pricingData.plans];
                  updated[index] = { ...updated[index], ctaText: e.target.value };
                  setPricingData({ ...pricingData, plans: updated });
                }}
                className="mb-2 text-sm"
              />
              <Input
                placeholder="Free Management Text"
                value={plan.freeManagement}
                onChange={(e) => {
                  const updated = [...pricingData.plans];
                  updated[index] = { ...updated[index], freeManagement: e.target.value };
                  setPricingData({ ...pricingData, plans: updated });
                }}
                className="mb-2 text-sm"
              />
              <Textarea
                placeholder="Features (one per line)"
                value={plan.features?.join("\n") || ""}
                onChange={(e) => {
                  const updated = [...pricingData.plans];
                  updated[index] = { ...updated[index], features: e.target.value.split("\n") };
                  setPricingData({ ...pricingData, plans: updated });
                }}
                rows={3}
                className="mb-2 text-sm"
              />
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={plan.highlighted}
                    onCheckedChange={(checked) => {
                      const updated = [...pricingData.plans];
                      updated[index] = { ...updated[index], highlighted: checked };
                      setPricingData({ ...pricingData, plans: updated });
                    }}
                  />
                  <Label className="text-xs">Recommended</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={plan.hasFreeDomainHosting}
                    onCheckedChange={(checked) => {
                      const updated = [...pricingData.plans];
                      updated[index] = { ...updated[index], hasFreeDomainHosting: checked };
                      setPricingData({ ...pricingData, plans: updated });
                    }}
                  />
                  <Label className="text-xs">Free Domain</Label>
                </div>
              </div>
            </Card>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setPricingData({
              ...pricingData,
              plans: [...pricingData.plans, {
                name: "",
                tag: "",
                regularPrice: "",
                price: "",
                bestFor: "",
                features: [],
                freeManagement: "",
                highlighted: false,
                hasFreeDomainHosting: false,
                ctaText: "",
              }]
            })}
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Plan
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderFinalCTAProperties = () => (
    <Accordion type="multiple" defaultValue={["content", "buttons", "bonuses"]} className="space-y-2">
      <AccordionItem value="content" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Content</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Badge Text</Label>
            <Input
              value={finalctaData.badge}
              onChange={(e) => setFinalctaData({ ...finalctaData, badge: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title</Label>
            <Input
              value={finalctaData.title}
              onChange={(e) => setFinalctaData({ ...finalctaData, title: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title Highlight</Label>
            <Input
              value={finalctaData.titleHighlight}
              onChange={(e) => setFinalctaData({ ...finalctaData, titleHighlight: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Subtitle</Label>
            <Textarea
              value={finalctaData.subtitle}
              onChange={(e) => setFinalctaData({ ...finalctaData, subtitle: e.target.value })}
              rows={2}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="buttons" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Buttons & Labels</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">CTA Button Text</Label>
            <Input
              value={finalctaData.ctaText}
              onChange={(e) => setFinalctaData({ ...finalctaData, ctaText: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Call Button Text</Label>
            <Input
              value={finalctaData.callText}
              onChange={(e) => setFinalctaData({ ...finalctaData, callText: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Validity Text</Label>
            <Input
              value={finalctaData.validityText}
              onChange={(e) => setFinalctaData({ ...finalctaData, validityText: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Expiry Warning</Label>
            <Input
              value={finalctaData.expiryWarning}
              onChange={(e) => setFinalctaData({ ...finalctaData, expiryWarning: e.target.value })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="bonuses" className="border rounded-lg px-3">
        <AccordionTrigger className="text-sm font-medium">Bonus Badges</AccordionTrigger>
        <AccordionContent className="space-y-3 pb-3">
          <div className="space-y-1">
            <Label className="text-xs">Landing Page Bonus</Label>
            <Input
              value={finalctaData.bonuses.landingPage}
              onChange={(e) => setFinalctaData({ 
                ...finalctaData, 
                bonuses: { ...finalctaData.bonuses, landingPage: e.target.value } 
              })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Domain Hosting Bonus</Label>
            <Input
              value={finalctaData.bonuses.domainHosting}
              onChange={(e) => setFinalctaData({ 
                ...finalctaData, 
                bonuses: { ...finalctaData.bonuses, domainHosting: e.target.value } 
              })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  const renderSectionProperties = () => {
    switch (selectedSection) {
      case "hero":
        return renderHeroProperties();
      case "faq":
        return renderFAQProperties();
      case "process":
        return renderProcessProperties();
      case "deliverables":
        return renderDeliverablesProperties();
      case "problem":
        return renderProblemProperties();
      case "trust":
        return renderTrustProperties();
      case "management":
        return renderManagementProperties();
      case "pricing":
        return renderPricingProperties();
      case "finalcta":
        return renderFinalCTAProperties();
      default:
        return (
          <p className="text-sm text-muted-foreground">
            Select a section to edit its properties.
          </p>
        );
    }
  };

  const getSectionLabel = () => {
    const labels: Record<string, string> = {
      hero: "Hero Section",
      problem: "Problem Section",
      deliverables: "Deliverables",
      management: "Management Highlight",
      pricing: "Pricing",
      process: "Process Timeline",
      trust: "Trust Section",
      faq: "FAQ",
      finalcta: "Final CTA",
    };
    return labels[selectedSection] || selectedSection;
  };

  return (
    <div className="w-80 bg-card border-l border-border h-full flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-sm">{getSectionLabel()}</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4">
          {renderSectionProperties()}
        </div>
      </ScrollArea>
      
      <Separator />
      
      <div className="p-4">
        <Button
          className="w-full"
          onClick={handleSave}
          disabled={updateSetting.isPending}
        >
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default EditorPropertiesPanel;
