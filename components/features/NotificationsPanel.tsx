import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/core/ui/sheet";
import { Bell, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import { Button } from "@/components/core/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Notification {
  id: number;
  type: "alert" | "info" | "success";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "alert",
    title: "Alerte Qualité de l'Air",
    message: "L'AQI à Bandim a dépassé 100. Évitez les activités extérieures prolongées.",
    time: "Il y a 15 min",
    read: false,
  },
  {
    id: 2,
    type: "success",
    title: "Amélioration détectée",
    message: "La qualité de l'air à Bissau Centre s'est améliorée. AQI actuel: 45",
    time: "Il y a 1h",
    read: false,
  },
  {
    id: 3,
    type: "info",
    title: "Prévision mise à jour",
    message: "Nouvelles prévisions disponibles pour les prochaines 48 heures.",
    time: "Il y a 2h",
    read: true,
  },
  {
    id: 4,
    type: "info",
    title: "Maintenance planifiée",
    message: "La station Aéroport sera en maintenance demain de 6h à 8h.",
    time: "Il y a 5h",
    read: true,
  },
];

interface NotificationsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NotificationsPanel = ({ open, onOpenChange }: NotificationsPanelProps) => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const dismissNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="w-5 h-5 text-aqi-unhealthy" />;
      case "success":
        return <CheckCircle className="w-5 h-5 text-aqi-good" />;
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="glass-strong w-96">
        <SheetHeader className="border-b border-border/50 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded-full">
                  {unreadCount}
                </span>
              )}
            </SheetTitle>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                Tout marquer comme lu
              </Button>
            )}
          </div>
        </SheetHeader>

        <div className="mt-4 space-y-3 max-h-[calc(100vh-120px)] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Aucune notification</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  "p-4 rounded-lg border transition-colors relative group",
                  notification.read
                    ? "bg-secondary/20 border-border/30"
                    : "bg-secondary/50 border-primary/30"
                )}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => dismissNotification(notification.id)}
                >
                  <X className="w-3 h-3" />
                </Button>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-foreground text-sm">
                        {notification.title}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-2">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
