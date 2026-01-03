import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Monitor, Tablet, Smartphone, RefreshCw, ExternalLink, ZoomIn, ZoomOut } from "lucide-react";
import { PageSection } from "@/hooks/usePageLayout";

interface EditorPreviewProps {
  sections: PageSection[];
  selectedSection: string | null;
  onSelectSection: (id: string | null) => void;
}

type DeviceType = "desktop" | "tablet" | "mobile";

const DEVICE_WIDTHS: Record<DeviceType, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

const EditorPreview = ({ sections, selectedSection, onSelectSection }: EditorPreviewProps) => {
  const [device, setDevice] = useState<DeviceType>("desktop");
  const [zoom, setZoom] = useState(100);
  const [key, setKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
  };

  // Send section order to iframe for highlighting
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === "SECTION_CLICKED") {
        onSelectSection(event.data.sectionId);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onSelectSection]);

  // Highlight selected section in iframe
  useEffect(() => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: "HIGHLIGHT_SECTION", sectionId: selectedSection },
        "*"
      );
    }
  }, [selectedSection]);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 10, 150));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 10, 50));
  };

  // Build URL with section order params
  const buildPreviewUrl = () => {
    const enabledSections = sections
      .filter((s) => s.enabled)
      .sort((a, b) => a.order - b.order)
      .map((s) => s.id)
      .join(",");
    
    return `/?preview=true&sections=${enabledSections}&editor=true&t=${key}`;
  };

  return (
    <div className="flex-1 flex flex-col bg-muted/30 h-full">
      {/* Toolbar */}
      <div className="h-14 bg-card border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Button
            variant={device === "desktop" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setDevice("desktop")}
          >
            <Monitor className="w-4 h-4" />
          </Button>
          <Button
            variant={device === "tablet" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setDevice("tablet")}
          >
            <Tablet className="w-4 h-4" />
          </Button>
          <Button
            variant={device === "mobile" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setDevice("mobile")}
          >
            <Smartphone className="w-4 h-4" />
          </Button>
          
          <div className="h-6 w-px bg-border mx-2" />
          
          <Button variant="ghost" size="icon" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground w-12 text-center">{zoom}%</span>
          <Button variant="ghost" size="icon" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Open Page
            </a>
          </Button>
        </div>
      </div>
      
      {/* Preview Area */}
      <div className="flex-1 overflow-auto p-6 flex items-start justify-center">
        <div
          className="bg-white shadow-2xl rounded-lg overflow-hidden transition-all duration-300"
          style={{
            width: DEVICE_WIDTHS[device],
            maxWidth: "100%",
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
          }}
        >
          <iframe
            ref={iframeRef}
            key={key}
            src={buildPreviewUrl()}
            className="w-full border-0"
            style={{
              height: device === "mobile" ? "667px" : device === "tablet" ? "1024px" : "900px",
            }}
            title="Page Preview"
          />
        </div>
      </div>
    </div>
  );
};

export default EditorPreview;
