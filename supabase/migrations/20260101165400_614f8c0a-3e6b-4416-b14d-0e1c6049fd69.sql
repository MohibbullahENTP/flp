-- Drop existing SELECT policy and recreate with explicit auth check
DROP POLICY IF EXISTS "Admins can view leads" ON public.leads;

CREATE POLICY "Admins can view leads" 
ON public.leads 
FOR SELECT 
USING (auth.uid() IS NOT NULL AND is_admin_or_editor(auth.uid()));