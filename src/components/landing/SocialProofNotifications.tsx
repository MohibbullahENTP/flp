import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User, Clock, X } from "lucide-react";

interface RecentLead {
  name: string;
  selected_plan: string | null;
  created_at: string;
}

const SocialProofNotifications = () => {
  const [notifications, setNotifications] = useState<RecentLead[]>([]);
  const [currentNotification, setCurrentNotification] = useState<RecentLead | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Fetch recent leads on mount
  useEffect(() => {
    const fetchRecentLeads = async () => {
      const { data, error } = await supabase
        .from('leads')
        .select('name, selected_plan, created_at')
        .order('created_at', { ascending: false })
        .limit(10);

      if (!error && data && data.length > 0) {
        setNotifications(data);
      }
    };

    fetchRecentLeads();
  }, []);

  // Show notifications periodically
  useEffect(() => {
    if (notifications.length === 0 || isDismissed) return;

    let currentIndex = 0;

    // Initial delay before first notification
    const initialTimer = setTimeout(() => {
      showNotification(currentIndex);
    }, 15000); // Show first notification after 15 seconds

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % notifications.length;
      showNotification(currentIndex);
    }, 30000); // Show a new notification every 30 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [notifications, isDismissed]);

  const showNotification = (index: number) => {
    if (isDismissed) return;
    setCurrentNotification(notifications[index]);
    setIsVisible(true);

    // Auto hide after 5 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 5000);
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getAnonymizedName = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length === 0) return "Someone";
    const firstName = parts[0];
    if (firstName.length <= 2) return firstName + "***";
    return firstName.substring(0, 2) + "***";
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
  };

  if (!currentNotification || isDismissed) return null;

  return (
    <div
      className={`fixed bottom-24 left-4 z-40 max-w-xs transition-all duration-500 transform ${
        isVisible
          ? "translate-x-0 opacity-100"
          : "-translate-x-full opacity-0"
      }`}
    >
      <div className="glass-card p-4 border-accent/30 shadow-lg relative overflow-hidden">
        {/* Accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
        
        {/* Close button */}
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 p-1 rounded-full hover:bg-secondary/50 transition-colors"
          aria-label="Dismiss notifications"
        >
          <X className="w-3 h-3 text-muted-foreground" />
        </button>

        <div className="flex items-start gap-3 pr-4">
          <div className="p-2 rounded-full bg-accent/20 flex-shrink-0">
            <User className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground font-medium">
              {getAnonymizedName(currentNotification.name)}{" "}
              <span className="text-muted-foreground font-normal">
                booked{" "}
                {currentNotification.selected_plan ? (
                  <span className="text-primary font-medium">
                    {currentNotification.selected_plan}
                  </span>
                ) : (
                  "a plan"
                )}
              </span>
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {getTimeAgo(currentNotification.created_at)}
              </span>
            </div>
          </div>
        </div>

        {/* Animated progress bar */}
        {isVisible && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary overflow-hidden">
            <div 
              className="h-full bg-accent animate-[shrink_5s_linear_forwards]"
              style={{ width: '100%' }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialProofNotifications;
