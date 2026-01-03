import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSiteSettings, useUpdateSiteSetting } from "@/hooks/useSiteSettings";
import { toast } from "sonner";
import { Save } from "lucide-react";
import ImageUploader from "./ImageUploader";

const SiteSettingsManager = () => {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSetting = useUpdateSiteSetting();

  // Contact settings
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");

  // Branding settings
  const [logo, setLogo] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [tagline, setTagline] = useState("");

  // Offer settings
  const [offerStartDate, setOfferStartDate] = useState("");
  const [offerEndDate, setOfferEndDate] = useState("");
  const [offerTitle, setOfferTitle] = useState("");

  // Social settings
  const [facebook, setFacebook] = useState("");
  const [instagram, setInstagram] = useState("");
  const [linkedin, setLinkedin] = useState("");

  useEffect(() => {
    if (settings) {
      setPhone(settings.contact?.phone || "");
      setWhatsapp(settings.contact?.whatsapp || "");
      setEmail(settings.contact?.email || "");
      setLogo(settings.branding?.logo || "");
      setCompanyName(settings.branding?.company_name || "");
      setTagline(settings.branding?.tagline || "");
      setOfferStartDate(settings.offer?.start_date || "");
      setOfferEndDate(settings.offer?.end_date || "");
      setOfferTitle(settings.offer?.title || "");
      setFacebook(settings.social?.facebook || "");
      setInstagram(settings.social?.instagram || "");
      setLinkedin(settings.social?.linkedin || "");
    }
  }, [settings]);

  const handleSaveContact = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "contact",
        value: { phone, whatsapp, email },
      });
      toast.success("Contact settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  const handleSaveBranding = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "branding",
        value: { logo, company_name: companyName, tagline },
      });
      toast.success("Branding settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  const handleSaveOffer = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "offer",
        value: { start_date: offerStartDate, end_date: offerEndDate, title: offerTitle },
      });
      toast.success("Offer settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  const handleSaveSocial = async () => {
    try {
      await updateSetting.mutateAsync({
        key: "social",
        value: { facebook, instagram, linkedin },
      });
      toast.success("Social settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  if (isLoading) {
    return <p className="text-muted-foreground">Loading settings...</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Contact Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <CardDescription>Update phone numbers and email</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp Number</Label>
            <Input id="whatsapp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <Button onClick={handleSaveContact} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Contact
          </Button>
        </CardContent>
      </Card>

      {/* Branding Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Branding</CardTitle>
          <CardDescription>Logo and company information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ImageUploader
            label="Logo"
            value={logo}
            onChange={setLogo}
            folder="branding"
          />
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input id="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tagline">Tagline</Label>
            <Input id="tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </div>
          <Button onClick={handleSaveBranding} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Branding
          </Button>
        </CardContent>
      </Card>

      {/* Offer Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Offer Details</CardTitle>
          <CardDescription>Promotional offer settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="offerTitle">Offer Title</Label>
            <Input id="offerTitle" value={offerTitle} onChange={(e) => setOfferTitle(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input id="startDate" type="date" value={offerStartDate} onChange={(e) => setOfferStartDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input id="endDate" type="date" value={offerEndDate} onChange={(e) => setOfferEndDate(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleSaveOffer} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Offer
          </Button>
        </CardContent>
      </Card>

      {/* Social Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Social Links</CardTitle>
          <CardDescription>Social media profile URLs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="facebook">Facebook</Label>
            <Input id="facebook" value={facebook} onChange={(e) => setFacebook(e.target.value)} placeholder="https://facebook.com/..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instagram">Instagram</Label>
            <Input id="instagram" value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="https://instagram.com/..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input id="linkedin" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="https://linkedin.com/..." />
          </div>
          <Button onClick={handleSaveSocial} disabled={updateSetting.isPending} className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Social
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SiteSettingsManager;
