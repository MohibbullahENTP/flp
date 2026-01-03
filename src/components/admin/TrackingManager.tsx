import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTrackingSettings, useUpdateTrackingSettings } from "@/hooks/useTrackingSettings";
import { toast } from "sonner";
import { Save, BarChart3, Facebook, Code, AlertCircle } from "lucide-react";

// Validation patterns matching database constraints
const TRACKING_PATTERNS = {
  facebookPixel: /^[0-9]{10,20}$/,
  googleAnalytics: /^G-[A-Z0-9]{8,12}$/,
  gtm: /^GTM-[A-Z0-9]{6,10}$/,
};

const validateTrackingId = (value: string, pattern: RegExp): boolean => {
  return value === "" || pattern.test(value);
};

const TrackingManager = () => {
  const { data: settings, isLoading } = useTrackingSettings();
  const updateSettings = useUpdateTrackingSettings();

  const [facebookPixelId, setFacebookPixelId] = useState("");
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState("");
  const [gtmId, setGtmId] = useState("");
  const [customScripts, setCustomScripts] = useState("");

  // Validation errors
  const [errors, setErrors] = useState({
    facebookPixel: "",
    googleAnalytics: "",
    gtm: "",
  });

  useEffect(() => {
    if (settings) {
      setFacebookPixelId(settings.facebook_pixel_id || "");
      setGoogleAnalyticsId(settings.google_analytics_id || "");
      setGtmId(settings.gtm_id || "");
      setCustomScripts(settings.custom_scripts || "");
    }
  }, [settings]);

  const validateAll = (): boolean => {
    const newErrors = {
      facebookPixel: "",
      googleAnalytics: "",
      gtm: "",
    };

    if (facebookPixelId && !validateTrackingId(facebookPixelId, TRACKING_PATTERNS.facebookPixel)) {
      newErrors.facebookPixel = "Invalid format. Must be 10-20 digits only.";
    }

    if (googleAnalyticsId && !validateTrackingId(googleAnalyticsId, TRACKING_PATTERNS.googleAnalytics)) {
      newErrors.googleAnalytics = "Invalid format. Must be G- followed by 8-12 alphanumeric characters.";
    }

    if (gtmId && !validateTrackingId(gtmId, TRACKING_PATTERNS.gtm)) {
      newErrors.gtm = "Invalid format. Must be GTM- followed by 6-10 alphanumeric characters.";
    }

    setErrors(newErrors);
    return !newErrors.facebookPixel && !newErrors.googleAnalytics && !newErrors.gtm;
  };

  const handleSave = async () => {
    if (!validateAll()) {
      toast.error("Please fix validation errors before saving");
      return;
    }

    try {
      await updateSettings.mutateAsync({
        facebook_pixel_id: facebookPixelId || null,
        google_analytics_id: googleAnalyticsId || null,
        gtm_id: gtmId || null,
        custom_scripts: customScripts || null,
      });
      toast.success("Tracking settings saved! Refresh the page to apply changes.");
    } catch {
      toast.error("Failed to save tracking settings. Check the format of your IDs.");
    }
  };

  if (isLoading) {
    return <p className="text-muted-foreground">Loading tracking settings...</p>;
  }

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Analytics & Tracking
          </CardTitle>
          <CardDescription>
            Configure tracking pixels and analytics. Changes will apply after page refresh.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Facebook Pixel */}
          <div className="space-y-2">
            <Label htmlFor="fbPixel" className="flex items-center gap-2">
              <Facebook className="w-4 h-4 text-blue-500" />
              Facebook Pixel ID
            </Label>
            <Input
              id="fbPixel"
              value={facebookPixelId}
              onChange={(e) => {
                setFacebookPixelId(e.target.value);
                if (errors.facebookPixel) setErrors(prev => ({ ...prev, facebookPixel: "" }));
              }}
              placeholder="Enter your Facebook Pixel ID (e.g., 123456789012345)"
              className={errors.facebookPixel ? "border-destructive" : ""}
            />
            {errors.facebookPixel ? (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.facebookPixel}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Find this in your Facebook Events Manager → Data Sources → Your Pixel
              </p>
            )}
          </div>

          {/* Google Analytics */}
          <div className="space-y-2">
            <Label htmlFor="ga4" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-orange-500" />
              Google Analytics 4 (GA4) Measurement ID
            </Label>
            <Input
              id="ga4"
              value={googleAnalyticsId}
              onChange={(e) => {
                setGoogleAnalyticsId(e.target.value.toUpperCase());
                if (errors.googleAnalytics) setErrors(prev => ({ ...prev, googleAnalytics: "" }));
              }}
              placeholder="Enter your GA4 ID (e.g., G-XXXXXXXXXX)"
              className={errors.googleAnalytics ? "border-destructive" : ""}
            />
            {errors.googleAnalytics ? (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.googleAnalytics}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Find this in GA4 → Admin → Data Streams → Your Stream → Measurement ID
              </p>
            )}
          </div>

          {/* Google Tag Manager */}
          <div className="space-y-2">
            <Label htmlFor="gtm">Google Tag Manager Container ID</Label>
            <Input
              id="gtm"
              value={gtmId}
              onChange={(e) => {
                setGtmId(e.target.value.toUpperCase());
                if (errors.gtm) setErrors(prev => ({ ...prev, gtm: "" }));
              }}
              placeholder="Enter your GTM ID (e.g., GTM-XXXXXXX)"
              className={errors.gtm ? "border-destructive" : ""}
            />
            {errors.gtm ? (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.gtm}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Optional. Use if you prefer managing all tags through GTM.
              </p>
            )}
          </div>

          {/* Custom Scripts */}
          <div className="space-y-2">
            <Label htmlFor="customScripts" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              Custom Scripts (Advanced)
            </Label>
            <Textarea
              id="customScripts"
              value={customScripts}
              onChange={(e) => setCustomScripts(e.target.value)}
              placeholder="Paste any additional tracking scripts here..."
              rows={6}
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Add any additional tracking or analytics scripts. Be careful with this option.
            </p>
          </div>

          <Button onClick={handleSave} disabled={updateSettings.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Tracking Settings
          </Button>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Setup Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h4 className="font-medium text-foreground mb-1">Facebook Pixel</h4>
            <p>Track visitor actions, create custom audiences, and measure ad performance. Get your Pixel ID from Facebook Events Manager.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-1">Google Analytics 4</h4>
            <p>Understand your traffic sources, user behavior, and conversion funnels. Create a GA4 property in Google Analytics.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-1">Google Tag Manager</h4>
            <p>If you use GTM, you can manage all your tags from there instead of adding individual IDs here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrackingManager;