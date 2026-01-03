import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";

const StickyMobileCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="glass border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="whatsapp" className="flex-1 gap-2">
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </Button>
          <Button variant="call" className="flex-1 gap-2">
            <Phone className="w-4 h-4" />
            Call Now
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Offer ends Jan 31, 2026
        </p>
      </div>
    </div>
  );
};

export default StickyMobileCTA;
