import { Button } from "@/components/ui/button";
import { MessageCircle, Wrench, RefreshCw, HeadphonesIcon, Check, Calendar, Gift, Globe } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const HeroSection = () => {
  const { data: settings } = useSiteSettings();
  
  const headline = settings?.hero?.headline || "১২ মাস ফ্রি ম্যানেজমেন্ট!";
  const subheadline = settings?.hero?.subheadline || "শুধুমাত্র ১লা জানুয়ারি থেকে ১৫ই জানুয়ারি ২০২৬ এর মধ্যে অর্ডার কনফার্ম করলে";
  const ctaText = settings?.hero?.cta_text || "এখনই শুরু করুন";
  const bgImage = settings?.hero?.bg_image;
  const offerTitle = settings?.offer?.title || "12 Months FREE Management";
  const whatsappNumber = settings?.contact?.whatsapp || "01333599959";

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in your website development service.");
    window.open(`https://wa.me/88${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section 
      className="relative min-h-screen noise-bg overflow-hidden"
      style={bgImage ? { 
        backgroundImage: `linear-gradient(to bottom, hsl(var(--background) / 0.9), hsl(var(--background) / 0.95)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : undefined}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
      
      <div className="section-container relative z-10 pt-8 pb-16 md:pt-16 md:pb-24">
        {/* Top chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 md:mb-12 animate-fade-in">
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-primary/20 text-primary border border-primary/40 flex items-center gap-2">
            <Gift className="w-4 h-4" />
            Bangladesh Launch Offer
          </span>
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-accent/20 text-accent border border-accent/40 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {subheadline}
          </span>
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-secondary text-foreground border border-border flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            {offerTitle}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold leading-tight mb-6 text-foreground">
              ফেসবুক পেজ থেকে ফুল ওয়েবসাইট—
              <span className="gradient-text block mt-2">{headline}</span>
            </h1>
            
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              আপনার ব্যবসার জন্য <span className="text-primary font-semibold">WordPress ওয়েবসাইট</span> বানিয়ে দেব—প্রোডাক্ট আপলোড, ইনফো সেটআপ, পেমেন্ট গেটওয়ে (থাকলে) ইন্টিগ্রেশন, বেসিক SEO—সবকিছুসহ।
            </p>

            {/* সবচেয়ে বড় সুবিধা highlight box */}
            <div className="glass-card p-4 mb-6 border-accent/30 max-w-xl mx-auto lg:mx-0">
              <p className="text-foreground font-semibold text-base flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                সবচেয়ে বড় সুবিধা:
              </p>
              <p className="text-accent font-medium text-lg mt-1">
                ওয়েবসাইট ম্যানেজ করার চিন্তা ১২ মাস আমাদের।
              </p>
            </div>

            {/* Key bullets */}
            <ul className="space-y-3 mb-8 text-left max-w-xl mx-auto lg:mx-0">
              {[
                "Theme-based বা brand-focused layout (প্ল্যান অনুযায়ী)",
                "মাসে ১–৪ বার ফ্রি আপডেট (প্ল্যান অনুযায়ী)",
                "টেকনিক্যাল ইস্যু ফিক্স + সাপোর্ট",
                "Tracking-ready (Pixel + events in Pro/Enterprise)",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground/90">
                  <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <Button variant="hero" size="lg" className="gap-2" onClick={handleWhatsAppClick}>
                <MessageCircle className="w-5 h-5" />
                {ctaText}
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="#pricing">প্ল্যান দেখুন</a>
              </Button>
            </div>

            {/* Micro-trust line */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <p className="text-sm text-foreground">
                Offer শুধুমাত্র যারা <span className="text-accent font-semibold">জানুয়ারি ২০২৬</span> এর মধ্যে অর্ডার কনফার্ম করবেন
              </p>
            </div>
          </div>

          {/* Right: Visual mockup */}
          <div className="relative animate-slide-up" style={{ animationDelay: "0.2s" }}>
            {/* Laptop mockup */}
            <div className="relative mx-auto max-w-lg">
              <div className="glass-card p-4 rounded-2xl glow-primary">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-destructive/60" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <span className="w-3 h-3 rounded-full bg-accent/60" />
                  </div>
                  <div className="flex-1 h-6 bg-secondary/50 rounded-full px-3 flex items-center">
                    <span className="text-xs text-foreground/70">yourbusiness.com</span>
                  </div>
                </div>
                
                {/* Website preview placeholder */}
                <div className="aspect-[16/10] rounded-lg bg-gradient-to-br from-secondary to-muted overflow-hidden relative">
                  <div className="absolute inset-0 flex flex-col">
                    {/* Header */}
                    <div className="h-12 bg-card/80 flex items-center px-4 gap-4">
                      <div className="w-20 h-4 bg-primary/30 rounded" />
                      <div className="flex-1" />
                      <div className="flex gap-3">
                        <div className="w-12 h-3 bg-foreground/20 rounded" />
                        <div className="w-12 h-3 bg-foreground/20 rounded" />
                        <div className="w-12 h-3 bg-foreground/20 rounded" />
                      </div>
                    </div>
                    {/* Hero area */}
                    <div className="flex-1 p-6 flex flex-col justify-center items-center">
                      <div className="w-48 h-4 bg-foreground/20 rounded mb-3" />
                      <div className="w-32 h-3 bg-foreground/15 rounded mb-6" />
                      <div className="w-24 h-8 bg-primary/40 rounded-lg" />
                    </div>
                    {/* Products grid */}
                    <div className="p-4 grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="aspect-square bg-card/50 rounded-lg" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating support cards */}
              <div className="absolute -right-4 md:-right-12 top-8 animate-float">
                <div className="glass-card p-3 flex items-center gap-3 shadow-lg border-accent/30">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-foreground pr-2">Monthly Update</span>
                </div>
              </div>

              <div className="absolute -left-4 md:-left-12 top-1/3 animate-float-delayed">
                <div className="glass-card p-3 flex items-center gap-3 shadow-lg border-primary/30">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground pr-2">Fix Technical Issue</span>
                </div>
              </div>

              <div className="absolute -right-4 md:-right-8 bottom-16 animate-float">
                <div className="glass-card p-3 flex items-center gap-3 shadow-lg border-blue-500/30">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <HeadphonesIcon className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-sm font-semibold text-foreground pr-2">Support Included</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="mt-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <CountdownTimer />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
