-- Add check constraints for tracking ID format validation
ALTER TABLE tracking_settings
ADD CONSTRAINT valid_fb_pixel CHECK (facebook_pixel_id IS NULL OR facebook_pixel_id ~ '^[0-9]{10,20}$'),
ADD CONSTRAINT valid_ga4 CHECK (google_analytics_id IS NULL OR google_analytics_id ~ '^G-[A-Z0-9]{8,12}$'),
ADD CONSTRAINT valid_gtm CHECK (gtm_id IS NULL OR gtm_id ~ '^GTM-[A-Z0-9]{6,10}$');