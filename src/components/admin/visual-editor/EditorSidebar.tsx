import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Layers, 
  Type, 
  Image, 
  Square, 
  MessageSquare, 
  DollarSign, 
  CheckCircle, 
  HelpCircle,
  Megaphone,
  GripVertical,
  Eye,
  EyeOff,
  Settings2,
  Palette
} from "lucide-react";
import { PageSection } from "@/hooks/usePageLayout";

interface EditorSidebarProps {
  sections: PageSection[];
  selectedSection: string | null;
  onSelectSection: (id: string) => void;
  onReorderSections: (sections: PageSection[]) => void;
  onToggleSection: (id: string, enabled: boolean) => void;
}

const SECTION_ICONS: Record<string, React.ReactNode> = {
  hero: <Image className="w-4 h-4" />,
  problem: <MessageSquare className="w-4 h-4" />,
  deliverables: <CheckCircle className="w-4 h-4" />,
  management: <Settings2 className="w-4 h-4" />,
  pricing: <DollarSign className="w-4 h-4" />,
  process: <Layers className="w-4 h-4" />,
  trust: <CheckCircle className="w-4 h-4" />,
  faq: <HelpCircle className="w-4 h-4" />,
  finalcta: <Megaphone className="w-4 h-4" />,
};

const COMPONENT_LIBRARY = [
  { id: "text-block", label: "Text Block", icon: <Type className="w-4 h-4" /> },
  { id: "image-block", label: "Image", icon: <Image className="w-4 h-4" /> },
  { id: "button-block", label: "Button", icon: <Square className="w-4 h-4" /> },
  { id: "card-block", label: "Card", icon: <Square className="w-4 h-4" /> },
];

const EditorSidebar = ({
  sections,
  selectedSection,
  onSelectSection,
  onReorderSections,
  onToggleSection,
}: EditorSidebarProps) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      const newSections = [...sections];
      const [removed] = newSections.splice(draggedIndex, 1);
      newSections.splice(dragOverIndex, 0, removed);
      
      // Update order values
      const reordered = newSections.map((section, index) => ({
        ...section,
        order: index,
      }));
      
      onReorderSections(reordered);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="w-72 bg-card border-r border-border h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          Visual Editor
        </h2>
        <p className="text-sm text-muted-foreground mt-1">Drag to reorder sections</p>
      </div>
      
      <Tabs defaultValue="sections" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-4 grid grid-cols-2">
          <TabsTrigger value="sections">Sections</TabsTrigger>
          <TabsTrigger value="components">Add New</TabsTrigger>
        </TabsList>
        
        <TabsContent value="sections" className="flex-1 overflow-auto p-4 space-y-2">
          {sections
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <Card
                key={section.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                onClick={() => onSelectSection(section.id)}
                className={`p-3 cursor-pointer transition-all ${
                  selectedSection === section.id 
                    ? "ring-2 ring-primary bg-primary/5" 
                    : "hover:bg-muted/50"
                } ${
                  dragOverIndex === index && draggedIndex !== index
                    ? "border-t-2 border-primary"
                    : ""
                } ${
                  draggedIndex === index ? "opacity-50" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <div className="text-muted-foreground">
                    {SECTION_ICONS[section.type] || <Square className="w-4 h-4" />}
                  </div>
                  <span className="flex-1 text-sm font-medium truncate">
                    {section.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSection(section.id, !section.enabled);
                      }}
                    >
                      {section.enabled ? (
                        <Eye className="w-3.5 h-3.5 text-green-500" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
        </TabsContent>
        
        <TabsContent value="components" className="flex-1 overflow-auto p-4">
          <p className="text-sm text-muted-foreground mb-4">
            Drag components to add them to your page
          </p>
          <div className="grid grid-cols-2 gap-2">
            {COMPONENT_LIBRARY.map((component) => (
              <Card
                key={component.id}
                draggable
                className="p-3 cursor-grab active:cursor-grabbing hover:bg-muted/50 transition-colors"
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    {component.icon}
                  </div>
                  <span className="text-xs font-medium">{component.label}</span>
                </div>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            More components coming soon
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EditorSidebar;
