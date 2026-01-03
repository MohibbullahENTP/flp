import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const Header = () => {
  const { data: settings } = useSiteSettings();
  
  const logo = settings?.branding?.logo;
  const companyName = settings?.branding?.company_name || "Funneldot™";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {logo ? (
              <img 
                src={logo} 
                alt={companyName} 
                className="h-8 w-auto object-contain"
              />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">F</span>
              </div>
            )}
            <span className="font-bold text-lg">{companyName}</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              প্ল্যান দেখুন
            </a>
            <Button variant="hero" size="sm" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              বুক করুন
            </Button>
          </nav>

          {/* Mobile CTA */}
          <Button variant="hero" size="sm" className="md:hidden gap-2">
            <MessageCircle className="w-4 h-4" />
            বুক করুন
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
