import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Check, MessageCircle, Star, X, Gift, Globe, Calendar, Shield, AlertTriangle, Users, Zap } from "lucide-react";
import LeadForm from "./LeadForm";
import PricingCardSkeleton from "./PricingCardSkeleton";
import PlanComparisonTable from "./PlanComparisonTable";
import { supabase } from "@/integrations/supabase/client";

const plans = [
  {
    name: "BASIC",
    tag: "Starter",
    regularPrice: "৳8,000",
    price: "৳5,000",
    bestFor: "ছোট/নতুন Facebook-based ব্যবসা",
    features: [
      "Theme-based design (আপনার পছন্দের স্টাইল থেকে)",
      "Product upload: up to 25",
      "Payment gateway integration (if available)",
      "Basic SEO setup",
      "Mobile responsive + basic security",
    ],
    freeManagement: "Monthly 1 update + tech support",
    highlighted: false,
    hasFreeDomainHosting: false,
    ctaText: "Basic বুক করুন",
  },
  {
    name: "PRO",
    tag: "Most Popular",
    regularPrice: "৳15,000",
    price: "৳9,000",
    bestFor: "নিয়মিত অর্ডার—এখন কনভার্সন/ট্র্যাকিং দরকার",
    features: [
      "Semi-custom conversion-focused layout",
      "Product upload: up to 60",
      "WhatsApp/Messenger optimized",
      "Pixel + basic events setup",
      "Basic CRO structure (trust + checkout flow)",
    ],
    freeManagement: "Monthly 2 updates + priority support",
    highlighted: true,
    hasFreeDomainHosting: true,
    ctaText: "Pro বুক করুন",
  },
  {
    name: "ENTERPRISE",
    tag: "Scale Ready",
    regularPrice: "৳25,000",
    price: "৳15,000",
    bestFor: "বড় ক্যাটালগ + ব্র্যান্ড লুক + পারফরম্যান্স দরকার",
    features: [
      "Custom UI layout (brand-first)",
      "Product upload: up to 150",
      "Advanced speed + security + backup",
      "Advanced tracking baseline (feasible scope)",
      "Launch QA checklist",
    ],
    freeManagement: "Monthly 4 updates + fast response support",
    highlighted: false,
    hasFreeDomainHosting: true,
    ctaText: "Enterprise বুক করুন",
  },
];

const SlotsCounter = () => {
  const [slotsRemaining, setSlotsRemaining] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const calculateRemaining = (count: number) => Math.max(0, 15 - count);

  useEffect(() => {
    const fetchLeadsCount = async () => {
      try {
        const { count, error } = await supabase
          .from('leads')
          .select('*', { count: 'exact', head: true })
          .gte('created_at', '2026-01-01T00:00:00')
          .lte('created_at', '2026-01-31T23:59:59');

        if (error) {
          console.error('Error fetching leads count:', error);
          setSlotsRemaining(15);
        } else {
          setSlotsRemaining(calculateRemaining(count || 0));
        }
      } catch (err) {
        console.error('Error:', err);
        setSlotsRemaining(15);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeadsCount();

    // Subscribe to realtime updates for leads table
    const channel = supabase
      .channel('leads-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'leads'
        },
        () => {
          // Refetch count when new lead is inserted
          fetchLeadsCount();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'leads'
        },
        () => {
          // Refetch count when lead is deleted
          fetchLeadsCount();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/50 animate-pulse">
        <div className="w-20 h-5 bg-accent/30 rounded" />
      </div>
    );
  }

  const urgencyLevel = slotsRemaining !== null && slotsRemaining <= 5 ? 'high' : 
                       slotsRemaining !== null && slotsRemaining <= 10 ? 'medium' : 'normal';

  return (
    <div 
      className={`relative overflow-hidden flex items-center gap-3 px-6 py-4 rounded-full border-2 transition-all duration-500 ${
        urgencyLevel === 'high' 
          ? 'bg-gradient-to-r from-destructive/30 via-destructive/20 to-destructive/30 border-destructive shadow-[0_0_30px_rgba(239,68,68,0.5)]' 
          : urgencyLevel === 'medium'
          ? 'bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-yellow-500/20 border-yellow-500/60 shadow-[0_0_20px_rgba(234,179,8,0.3)]'
          : 'bg-accent/20 border-accent/50 shadow-glow-accent'
      }`}
    >
      {/* Animated gradient overlay for urgency */}
      {urgencyLevel === 'high' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-destructive/20 to-transparent animate-[shimmer_2s_infinite] pointer-events-none" 
             style={{ backgroundSize: '200% 100%' }} />
      )}
      {urgencyLevel === 'medium' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/15 to-transparent animate-[shimmer_3s_infinite] pointer-events-none" 
             style={{ backgroundSize: '200% 100%' }} />
      )}
      
      {/* Pulsing ring effect */}
      {urgencyLevel === 'high' && (
        <div className="absolute inset-0 rounded-full border-2 border-destructive animate-ping opacity-30 pointer-events-none" />
      )}
      
      <div className={`relative p-2.5 rounded-full transition-all duration-300 ${
        urgencyLevel === 'high' 
          ? 'bg-destructive/40 shadow-[0_0_15px_rgba(239,68,68,0.6)]' 
          : urgencyLevel === 'medium'
          ? 'bg-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.4)]'
          : 'bg-accent/30'
      }`}>
        <Users className={`w-5 h-5 transition-all duration-300 ${
          urgencyLevel === 'high' 
            ? 'text-destructive animate-pulse' 
            : urgencyLevel === 'medium'
            ? 'text-yellow-400'
            : 'text-accent'
        }`} />
      </div>
      
      <div className="relative flex flex-col">
        <span className={`text-2xl font-bold transition-all duration-300 ${
          urgencyLevel === 'high' 
            ? 'text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' 
            : urgencyLevel === 'medium'
            ? 'text-yellow-400 drop-shadow-[0_0_6px_rgba(234,179,8,0.6)]'
            : 'text-accent'
        }`}>
          {slotsRemaining !== null ? slotsRemaining : '—'}/15
        </span>
        <span className="text-xs text-muted-foreground">Slots Remaining</span>
      </div>
      
      <div className="relative ml-2 flex items-center gap-1.5">
        <Zap className={`w-5 h-5 transition-all duration-300 ${
          urgencyLevel === 'high' 
            ? 'text-destructive animate-[pulse-glow_1s_ease-in-out_infinite]' 
            : urgencyLevel === 'medium'
            ? 'text-yellow-400 animate-pulse'
            : 'text-accent'
        }`} />
        <span className={`text-sm font-semibold transition-all duration-300 ${
          urgencyLevel === 'high' 
            ? 'text-destructive' 
            : urgencyLevel === 'medium'
            ? 'text-yellow-400'
            : 'text-accent'
        }`}>
          {urgencyLevel === 'high' ? '🔥 Almost Gone!' : urgencyLevel === 'medium' ? '⚡ Hurry Up!' : 'Free Landing Page'}
        </span>
      </div>
    </div>
  );
};

const PricingSection = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load for smooth skeleton transition
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="pricing" className="section-spacing relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        {/* Section Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            প্যাকেজ ও প্রাইসিং
          </h2>
          <p className="text-primary font-semibold text-lg">(January 2026 Launch Offer)</p>
        </div>

        {/* Slots Counter - Prominent Position */}
        <div className="flex justify-center mb-6">
          <SlotsCounter />
        </div>

        {/* Offer Stack Highlight Bar */}
        <div className="glass-card p-4 md:p-6 mb-8 max-w-4xl mx-auto border-primary/30">
          <h3 className="text-center text-base md:text-lg font-semibold mb-4 text-primary flex items-center justify-center gap-2">
            <Gift className="w-5 h-5" />
            January 2026 Bangladesh Launch Bonuses
          </h3>
          
          {/* Offer validity */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-foreground text-sm font-medium">Valid: Jan 1–31, 2026</span>
            </div>
          </div>

          {/* Bonus Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
              <div className="p-2 rounded-full bg-accent/20">
                <Shield className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-accent">12 Months FREE Management</p>
                <p className="text-xs text-muted-foreground">সব প্ল্যানে অন্তর্ভুক্ত</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
              <div className="p-2 rounded-full bg-accent/20">
                <Gift className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-accent">Free Landing Page Setup</p>
                <p className="text-xs text-muted-foreground">First 15 clients only (Any plan)</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="p-2 rounded-full bg-primary/20">
                <Globe className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-primary">1 Year Domain + Hosting FREE</p>
                <p className="text-xs text-muted-foreground">Pro & Enterprise only</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <div className="p-2 rounded-full bg-destructive/20">
                <AlertTriangle className="w-4 h-4 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-medium text-destructive">Deadline Alert</p>
                <p className="text-xs text-muted-foreground">Jan 31, 2026 পরে bonuses থাকবে না</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {isLoading ? (
            <>
              <PricingCardSkeleton />
              <PricingCardSkeleton highlighted />
              <PricingCardSkeleton />
            </>
          ) : (
            plans.map((plan, index) => (
            <div
              key={index}
              className={`relative glass-card p-5 md:p-6 transition-all duration-300 flex flex-col ${
                plan.highlighted
                  ? "border-primary/50 scale-[1.02] md:scale-105 glow-primary"
                  : "hover:border-primary/30"
              }`}
            >
              {/* Badges */}
              <div className="absolute -top-3 right-4 flex gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground">
                  January Only
                </span>
              </div>

              {plan.highlighted && (
                <div className="absolute -top-3 left-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
                    <Star className="w-3 h-3" />
                    Recommended
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-4 mt-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-2">
                  {plan.tag}
                </span>
                <h3 className="text-xl font-bold">{plan.name}</h3>
              </div>
              
              {/* Price Block */}
              <div className="text-center p-4 rounded-xl bg-secondary/50 border border-border mb-4">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-xs text-muted-foreground">Regular:</span>
                  <span className="text-sm text-muted-foreground line-through">{plan.regularPrice}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs text-muted-foreground">Offer:</span>
                  <span className={`text-3xl font-bold ${plan.highlighted ? "gradient-text" : "text-accent"}`}>
                    {plan.price}
                  </span>
                </div>
                <span className="text-xs text-accent font-medium">(January Only)</span>
              </div>

              {/* Best For */}
              <div className="text-center mb-4">
                <p className="text-xs text-muted-foreground">Best for:</p>
                <p className="text-sm text-foreground font-medium">{plan.bestFor}</p>
              </div>

              {/* Features */}
              <div className="flex-grow">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Key Features:</p>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-primary" : "text-accent"}`} />
                      <span className="text-foreground text-xs">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Free Management Highlight */}
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-4 h-4 text-accent" />
                  <span className="text-xs font-semibold text-accent uppercase">12 Months FREE Management</span>
                </div>
                <p className="text-xs text-muted-foreground pl-6">{plan.freeManagement}</p>
              </div>

              {/* Bonuses */}
              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Bonuses:</p>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/20">
                  <Gift className="w-3 h-3 text-accent flex-shrink-0" />
                  <span className="text-xs text-accent">🎁 First 15: Free Landing Page Setup</span>
                </div>
                {plan.hasFreeDomainHosting ? (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20">
                    <Globe className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs text-primary">🎁 1 Year Domain + Hosting FREE</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted border border-border">
                    <X className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">Domain + Hosting free নয়</span>
                  </div>
                )}
              </div>

              {/* CTA */}
              <Button
                variant={plan.highlighted ? "hero" : "heroOutline"}
                className="w-full"
                onClick={() => setSelectedPlan(plan.name)}
              >
                <MessageCircle className="w-4 h-4" />
                {plan.ctaText}
              </Button>
            </div>
            ))
          )}
        </div>

        {/* Comparison Table */}
        <PlanComparisonTable />

        {/* Micro Disclaimer */}
        <div className="text-center mt-8 max-w-2xl mx-auto">
          <p className="text-muted-foreground text-xs leading-relaxed">
            "Free management includes small updates and technical support as per plan limits. Full redesign/new features and paid third-party licenses are not included."
          </p>
        </div>
      </div>

      {/* Lead Form Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedPlan(null)}
          />
          <div className="relative w-full max-w-md glass-card p-6 md:p-8 animate-fade-in">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary mb-3">
                {selectedPlan} Plan
              </span>
              <h3 className="text-xl font-bold">বুকিং রিকোয়েস্ট</h3>
              <p className="text-sm text-muted-foreground mt-2">
                আপনার তথ্য দিন, আমরা শীঘ্রই যোগাযোগ করব
              </p>
            </div>

            <LeadForm 
              selectedPlan={selectedPlan} 
              onSuccess={() => setSelectedPlan(null)} 
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default PricingSection;
