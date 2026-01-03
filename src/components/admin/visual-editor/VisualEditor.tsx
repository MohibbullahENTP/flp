import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Save, Undo } from "lucide-react";
import { toast } from "sonner";
import EditorSidebar from "./EditorSidebar";
import EditorPreview from "./EditorPreview";
import EditorPropertiesPanel from "./EditorPropertiesPanel";
import { usePageLayout, useUpdatePageLayout, PageSection, DEFAULT_SECTIONS } from "@/hooks/usePageLayout";

const VisualEditor = () => {
  const { data: savedSections, isLoading } = usePageLayout();
  const updateLayout = useUpdatePageLayout();
  
  const [sections, setSections] = useState<PageSection[]>(DEFAULT_SECTIONS);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (savedSections) {
      setSections(savedSections);
    }
  }, [savedSections]);

  const handleReorderSections = (newSections: PageSection[]) => {
    setSections(newSections);
    setHasChanges(true);
  };

  const handleToggleSection = (id: string, enabled: boolean) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === id ? { ...section, enabled } : section
      )
    );
    setHasChanges(true);
  };

  const handleSaveLayout = async () => {
    try {
      await updateLayout.mutateAsync(sections);
      toast.success("Layout saved successfully!");
      setHasChanges(false);
    } catch {
      toast.error("Failed to save layout");
    }
  };

  const handleResetLayout = () => {
    if (savedSections) {
      setSections(savedSections);
      setHasChanges(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-[calc(100vh-200px)] flex items-center justify-center">
        <p className="text-muted-foreground">Loading editor...</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      {/* Top Bar */}
      <div className="h-12 bg-card border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Page Builder</span>
          {hasChanges && (
            <span className="text-xs bg-amber-500/20 text-amber-600 px-2 py-0.5 rounded">
              Unsaved changes
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetLayout}
            disabled={!hasChanges}
          >
            <Undo className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleSaveLayout}
            disabled={!hasChanges || updateLayout.isPending}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Layout
          </Button>
        </div>
      </div>

      {/* Editor Layout */}
      <div className="flex-1 flex overflow-hidden">
        <EditorSidebar
          sections={sections}
          selectedSection={selectedSection}
          onSelectSection={setSelectedSection}
          onReorderSections={handleReorderSections}
          onToggleSection={handleToggleSection}
        />
        <EditorPreview
          sections={sections}
          selectedSection={selectedSection}
          onSelectSection={setSelectedSection}
        />
        <EditorPropertiesPanel
          selectedSection={selectedSection}
          onClose={() => setSelectedSection(null)}
        />
      </div>
    </div>
  );
};

export default VisualEditor;
