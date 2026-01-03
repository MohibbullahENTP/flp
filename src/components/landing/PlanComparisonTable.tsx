import { useState } from "react";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const comparisonData = [
  {
    category: "Design",
    features: [
      { name: "Design Type", basic: "Theme-based", pro: "Semi-custom", enterprise: "Custom UI" },
      { name: "Mobile Responsive", basic: true, pro: true, enterprise: true },
      { name: "Brand-first Layout", basic: false, pro: false, enterprise: true },
    ],
  },
  {
    category: "Products & Content",
    features: [
      { name: "Product Upload Limit", basic: "Up to 25", pro: "Up to 60", enterprise: "Up to 150" },
      { name: "Payment Gateway", basic: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Marketing & Tracking",
    features: [
      { name: "Basic SEO", basic: true, pro: true, enterprise: true },
      { name: "WhatsApp/Messenger Optimized", basic: false, pro: true, enterprise: true },
      { name: "Pixel + Events Setup", basic: false, pro: true, enterprise: true },
      { name: "Advanced Tracking", basic: false, pro: false, enterprise: true },
      { name: "CRO Structure", basic: false, pro: true, enterprise: true },
    ],
  },
  {
    category: "Performance & Security",
    features: [
      { name: "Basic Security", basic: true, pro: true, enterprise: true },
      { name: "Advanced Speed Optimization", basic: false, pro: false, enterprise: true },
      { name: "Advanced Security + Backup", basic: false, pro: false, enterprise: true },
      { name: "Launch QA Checklist", basic: false, pro: false, enterprise: true },
    ],
  },
  {
    category: "Support & Management",
    features: [
      { name: "12 Months FREE Management", basic: true, pro: true, enterprise: true },
      { name: "Monthly Updates", basic: "1 update", pro: "2 updates", enterprise: "4 updates" },
      { name: "Support Level", basic: "Tech Support", pro: "Priority Support", enterprise: "Fast Response" },
    ],
  },
  {
    category: "Bonuses (January 2026)",
    features: [
      { name: "Free Landing Page (First 15)", basic: true, pro: true, enterprise: true },
      { name: "1 Year Domain + Hosting FREE", basic: false, pro: true, enterprise: true },
    ],
  },
];

const PlanComparisonTable = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const renderValue = (value: boolean | string) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-accent mx-auto" />
      ) : (
        <X className="w-5 h-5 text-muted-foreground/50 mx-auto" />
      );
    }
    return <span className="text-xs text-foreground">{value}</span>;
  };

  return (
    <div className="mt-12">
      {/* Toggle Button */}
      <div className="flex justify-center mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="gap-2"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Hide Comparison
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Compare All Plans
            </>
          )}
        </Button>
      </div>

      {/* Comparison Table */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-card overflow-hidden">
          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
            <div className="grid grid-cols-4 text-center">
              <div className="p-3 md:p-4 border-r border-border">
                <span className="text-sm font-medium text-muted-foreground">Features</span>
              </div>
              <div className="p-3 md:p-4 border-r border-border">
                <div className="space-y-1">
                  <span className="text-sm font-bold text-foreground">BASIC</span>
                  <p className="text-xs text-muted-foreground line-through">৳8,000</p>
                  <p className="text-sm font-bold text-accent">৳5,000</p>
                </div>
              </div>
              <div className="p-3 md:p-4 border-r border-border bg-primary/5">
                <div className="space-y-1">
                  <span className="text-sm font-bold text-primary">PRO ⭐</span>
                  <p className="text-xs text-muted-foreground line-through">৳15,000</p>
                  <p className="text-sm font-bold gradient-text">৳9,000</p>
                </div>
              </div>
              <div className="p-3 md:p-4">
                <div className="space-y-1">
                  <span className="text-sm font-bold text-foreground">ENTERPRISE</span>
                  <p className="text-xs text-muted-foreground line-through">৳25,000</p>
                  <p className="text-sm font-bold text-accent">৳15,000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="max-h-[500px] overflow-y-auto">
            {comparisonData.map((section, sIdx) => (
              <div key={sIdx}>
                {/* Category Header */}
                <div className="grid grid-cols-4 bg-secondary/50">
                  <div className="col-span-4 p-2 md:p-3 border-b border-border">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {section.category}
                    </span>
                  </div>
                </div>
                {/* Features */}
                {section.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="grid grid-cols-4 border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="p-2 md:p-3 border-r border-border/50 flex items-center">
                      <span className="text-xs text-foreground">{feature.name}</span>
                    </div>
                    <div className="p-2 md:p-3 border-r border-border/50 flex items-center justify-center">
                      {renderValue(feature.basic)}
                    </div>
                    <div className="p-2 md:p-3 border-r border-border/50 flex items-center justify-center bg-primary/5">
                      {renderValue(feature.pro)}
                    </div>
                    <div className="p-2 md:p-3 flex items-center justify-center">
                      {renderValue(feature.enterprise)}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanComparisonTable;
