-- Add public read policy for site_settings so all visitors can see page content
CREATE POLICY "Public can read site settings" 
ON public.site_settings 
FOR SELECT 
USING (true);