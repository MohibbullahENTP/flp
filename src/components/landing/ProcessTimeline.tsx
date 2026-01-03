import { MessageSquare, CheckSquare, Palette, Upload, PlayCircle, HeadphonesIcon, ArrowRight, LucideIcon } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  CheckSquare,
  Palette,
  Upload,
  PlayCircle,
  HeadphonesIcon,
};

const defaultSteps = [
  { title: "ইনবক্স/WhatsApp", description: "প্রয়োজন জানাবেন", icon: "MessageSquare" },
  { title: "প্ল্যান সিলেক্ট", description: "ডোমেইন/হোস্টিং সেট", icon: "CheckSquare" },
  { title: "ডিজাইন ফাইনাল", description: "থিম/লেআউট অ্যাপ্রুভাল", icon: "Palette" },
  { title: "প্রোডাক্ট আপলোড", description: "ইনফো + ইমেজ সেটআপ", icon: "Upload" },
  { title: "টেস্টিং + লাইভ", description: "QA ও লঞ্চ", icon: "PlayCircle" },
  { title: "ম্যানেজমেন্ট শুরু", description: "১২ মাস সাপোর্ট", icon: "HeadphonesIcon" },
];

const ProcessTimeline = () => {
  const { data: settings } = useSiteSettings();
  
  // Use dynamic steps if available, otherwise use defaults
  const dynamicSteps = settings?.process?.steps;
  const steps = dynamicSteps?.length ? dynamicSteps.map((step, index) => ({
    ...step,
    icon: defaultSteps[index]?.icon || "CheckSquare",
    color: index >= 4 ? "accent" : "primary"
  })) : defaultSteps.map((step, index) => ({
    ...step,
    color: index >= 4 ? "accent" : "primary"
  }));

  return (
    <section className="section-spacing relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/30 mb-4">
            <ArrowRight className="w-3 h-3" />
            প্রক্রিয়া
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            কাজের প্রক্রিয়া
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            Simple & Clear—<span className="text-accent font-semibold">{steps.length}টি সহজ ধাপে</span> আপনার ওয়েবসাইট রেডি
          </p>
        </div>

        {/* Desktop: Horizontal */}
        <div className="hidden md:block">
          <div className="relative max-w-5xl mx-auto">
            {/* Connection line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/50 via-accent/50 to-accent/50" />
            
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${Math.min(steps.length, 6)}, 1fr)` }}>
              {steps.map((step, index) => {
                const IconComponent = iconMap[step.icon || "CheckSquare"] || CheckSquare;
                const color = step.color || (index >= 4 ? "accent" : "primary");
                return (
                  <div key={index} className="relative flex flex-col items-center text-center">
                    <div className={`relative z-10 w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-4 group hover:border-${color}/50 transition-colors hover:scale-105`}>
                      <IconComponent className={`w-7 h-7 ${color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                      <span className={`absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                        color === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
                      }`}>
                        {index + 1}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm mb-1 text-foreground">{step.title}</h4>
                    <p className="text-xs text-foreground/60">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: Vertical */}
        <div className="md:hidden">
          <div className="relative space-y-6">
            {/* Vertical line */}
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary/50 via-accent/50 to-accent/50" />
            
            {steps.map((step, index) => {
              const IconComponent = iconMap[step.icon || "CheckSquare"] || CheckSquare;
              const color = step.color || (index >= 4 ? "accent" : "primary");
              return (
                <div key={index} className="relative flex items-start gap-4 pl-4">
                  <div className={`relative z-10 w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center flex-shrink-0 ${
                    color === 'accent' ? 'border-accent/30' : 'border-primary/30'
                  }`}>
                    <IconComponent className={`w-5 h-5 ${color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                    <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                      color === 'accent' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
                    }`}>
                      {index + 1}
                    </span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-bold text-foreground mb-0.5">{step.title}</h4>
                    <p className="text-sm text-foreground/60">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
