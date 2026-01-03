import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface TrackingSettings {
  id: string;
  facebook_pixel_id: string | null;
  google_analytics_id: string | null;
  gtm_id: string | null;
  custom_scripts: string | null;
  updated_at: string;
}

export const useTrackingSettings = () => {
  return useQuery({
    queryKey: ["tracking-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("tracking_settings")
        .select("*")
        .limit(1)
        .maybeSingle();
      
      if (error) throw error;
      return data as TrackingSettings | null;
    },
  });
};

export const useUpdateTrackingSettings = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (settings: Partial<TrackingSettings>) => {
      const { data: existing } = await supabase
        .from("tracking_settings")
        .select("id")
        .limit(1)
        .maybeSingle();
      
      if (existing) {
        const { error } = await supabase
          .from("tracking_settings")
          .update({ ...settings, updated_at: new Date().toISOString() })
          .eq("id", existing.id);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("tracking_settings")
          .insert(settings);
        
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tracking-settings"] });
    },
  });
};
