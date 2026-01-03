import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ContactSettings {
  phone: string;
  whatsapp: string;
  email: string;
}

export interface BrandingSettings {
  logo: string;
  company_name: string;
  tagline: string;
}

export interface OfferSettings {
  start_date: string;
  end_date: string;
  title: string;
}

export interface SocialSettings {
  facebook: string;
  instagram: string;
  linkedin: string;
}

export interface HeroSettings {
  headline: string;
  subheadline: string;
  cta_text: string;
  bg_image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSettings {
  items: FAQItem[];
}

export interface PricingPlan {
  name: string;
  tag: string;
  regularPrice: string;
  price: string;
  bestFor: string;
  features: string[];
  freeManagement: string;
  highlighted: boolean;
  hasFreeDomainHosting: boolean;
  ctaText: string;
}

export interface PricingSettings {
  title: string;
  subtitle: string;
  validityText: string;
  plans: PricingPlan[];
  bonuses: {
    management: string;
    landingPage: string;
    domainHosting: string;
    deadline: string;
  };
}

export interface FooterSettings {
  copyright: string;
  address: string;
  hours: string;
}

export interface DeliverableItem {
  icon: string;
  title: string;
  description: string;
  highlight: boolean;
}

export interface DeliverablesSettings {
  badge: string;
  title: string;
  subtitle: string;
  items: DeliverableItem[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProcessSettings {
  badge: string;
  title: string;
  subtitle: string;
  steps: ProcessStep[];
}

export interface PainPoint {
  icon: string;
  text: string;
  subtext: string;
}

export interface ProblemSettings {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  solutionTitle: string;
  solutionText: string;
  painPoints: PainPoint[];
}

export interface TrustPoint {
  icon: string;
  title: string;
  description: string;
}

export interface TrustSettings {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  whyOfferTitle: string;
  whyOfferText: string;
  brandName: string;
  brandTagline: string;
  trustPoints: TrustPoint[];
}

export interface ManagementItem {
  text: string;
  subtext: string;
}

export interface ManagementSettings {
  badge: string;
  title: string;
  subtitle: string;
  included: ManagementItem[];
  notIncluded: ManagementItem[];
}

export interface FinalCTASettings {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  ctaText: string;
  callText: string;
  validityText: string;
  expiryWarning: string;
  bonuses: {
    landingPage: string;
    domainHosting: string;
  };
}

export interface AllSiteSettings {
  contact?: ContactSettings;
  branding?: BrandingSettings;
  offer?: OfferSettings;
  social?: SocialSettings;
  hero?: HeroSettings;
  faq?: FAQSettings;
  pricing?: PricingSettings;
  footer?: FooterSettings;
  deliverables?: DeliverablesSettings;
  process?: ProcessSettings;
  problem?: ProblemSettings;
  trust?: TrustSettings;
  management?: ManagementSettings;
  finalcta?: FinalCTASettings;
}

export const useSiteSettings = () => {
  return useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*");
      
      if (error) throw error;
      
      const settings: Record<string, unknown> = {};
      data?.forEach((row) => {
        settings[row.key] = row.value;
      });
      
      return settings as AllSiteSettings;
    },
  });
};

export const useUpdateSiteSetting = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ key, value }: { key: string; value: Record<string, unknown> }) => {
      // Check if record exists
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", key)
        .maybeSingle();
      
      if (existing) {
        // Update existing record
        const { error } = await supabase
          .from("site_settings")
          .update({ value: value as unknown as Record<string, never>, updated_at: new Date().toISOString() })
          .eq("key", key);
        
        if (error) throw error;
      } else {
        // Insert new record
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key, value: value as unknown as Record<string, never> }]);
        
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
    },
  });
};
