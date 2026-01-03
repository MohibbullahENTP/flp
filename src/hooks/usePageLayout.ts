import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PageSection {
  id: string;
  type: string;
  label: string;
  enabled: boolean;
  order: number;
}

export interface PageLayoutSettings {
  sections: PageSection[];
}

export const DEFAULT_SECTIONS: PageSection[] = [
  { id: "hero", type: "hero", label: "Hero Section", enabled: true, order: 0 },
  { id: "problem", type: "problem", label: "Problem Section", enabled: true, order: 1 },
  { id: "deliverables", type: "deliverables", label: "Deliverables", enabled: true, order: 2 },
  { id: "management", type: "management", label: "Management Highlight", enabled: true, order: 3 },
  { id: "pricing", type: "pricing", label: "Pricing", enabled: true, order: 4 },
  { id: "process", type: "process", label: "Process Timeline", enabled: true, order: 5 },
  { id: "trust", type: "trust", label: "Trust Section", enabled: true, order: 6 },
  { id: "faq", type: "faq", label: "FAQ", enabled: true, order: 7 },
  { id: "finalcta", type: "finalcta", label: "Final CTA", enabled: true, order: 8 },
];

export const usePageLayout = () => {
  return useQuery({
    queryKey: ["page-layout"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("key", "page_layout")
        .maybeSingle();
      
      if (error) throw error;
      
      if (data?.value) {
        return (data.value as unknown as PageLayoutSettings).sections || DEFAULT_SECTIONS;
      }
      
      return DEFAULT_SECTIONS;
    },
  });
};

export const useUpdatePageLayout = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (sections: PageSection[]) => {
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", "page_layout")
        .maybeSingle();
      
      const value = { sections } as unknown as Record<string, never>;
      
      if (existing) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value, updated_at: new Date().toISOString() })
          .eq("key", "page_layout");
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key: "page_layout", value }]);
        
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["page-layout"] });
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
    },
  });
};
