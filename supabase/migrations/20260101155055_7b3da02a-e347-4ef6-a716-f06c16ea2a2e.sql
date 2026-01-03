-- Insert default site settings for all page sections
INSERT INTO site_settings (key, value) VALUES
  ('hero', '{"headline": "১২ মাস ফ্রি ম্যানেজমেন্ট!", "subheadline": "শুধুমাত্র ১লা জানুয়ারি থেকে ১৫ই জানুয়ারি ২০২৬ এর মধ্যে অর্ডার কনফার্ম করলে", "cta_text": "এখনই শুরু করুন", "bg_image": ""}'::jsonb),
  ('faq', '{"items": [{"question": "ওয়ার্ডপ্রেস ওয়েবসাইট কেন?", "answer": "ওয়ার্ডপ্রেস বিশ্বের সবচেয়ে জনপ্রিয় CMS যা সহজে কাস্টমাইজ করা যায়।"}, {"question": "ডেলিভারি টাইম কত?", "answer": "অর্ডার কনফার্মের পর ৭-১০ কার্যদিবসের মধ্যে ডেলিভারি।"}, {"question": "পেমেন্ট কিভাবে করব?", "answer": "বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন।"}]}'::jsonb),
  ('pricing', '{"plans": [{"name": "BASIC", "price": 5000, "products": 25, "updates": 1}, {"name": "PRO", "price": 9000, "products": 60, "updates": 2, "recommended": true}, {"name": "ENTERPRISE", "price": 15000, "products": 150, "updates": 4}]}'::jsonb),
  ('footer', '{"copyright": "© 2026 Funneldot™. All rights reserved.", "address": "Dhaka, Bangladesh", "hours": "10:00 AM - 8:00 PM"}'::jsonb),
  ('deliverables', '{"items": ["Product Upload", "Basic SEO Setup", "Pixel Integration", "Payment Gateway", "Mobile Responsive", "Speed Optimization"]}'::jsonb),
  ('process', '{"steps": [{"title": "অর্ডার", "description": "প্ল্যান সিলেক্ট করে অর্ডার করুন"}, {"title": "পেমেন্ট", "description": "৫০% অগ্রিম পেমেন্ট করুন"}, {"title": "ডেভেলপমেন্ট", "description": "৭-১০ দিনে ডেলিভারি"}, {"title": "হ্যান্ডওভার", "description": "বাকি পেমেন্ট ও ট্রেনিং"}]}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('site-images', 'site-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for site-images bucket
CREATE POLICY "Anyone can view site images"
ON storage.objects FOR SELECT
USING (bucket_id = 'site-images');

CREATE POLICY "Admins can upload site images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'site-images' AND has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update site images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'site-images' AND has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete site images"
ON storage.objects FOR DELETE
USING (bucket_id = 'site-images' AND has_role(auth.uid(), 'admin'));