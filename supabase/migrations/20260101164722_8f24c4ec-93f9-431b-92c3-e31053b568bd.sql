-- Drop existing public read policies
DROP POLICY IF EXISTS "Anyone can read site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Anyone can read tracking settings" ON public.tracking_settings;

-- Create admin-only read policies
CREATE POLICY "Admins can read site settings" 
ON public.site_settings 
FOR SELECT 
USING (is_admin_or_editor(auth.uid()));

CREATE POLICY "Admins can read tracking settings" 
ON public.tracking_settings 
FOR SELECT 
USING (is_admin_or_editor(auth.uid()));