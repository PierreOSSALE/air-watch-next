import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/core/ui/dialog";
import { Label } from "@/components/core/ui/label";
import { Switch } from "@/components/core/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/core/ui/select";
import { Slider } from "@/components/core/ui/slider";
import { useState, useEffect } from "react";
import { Bell, Moon, Sun, Gauge, MapPin } from "lucide-react";
import { toast } from "sonner";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SettingsDialog = ({ open, onOpenChange }: SettingsDialogProps) => {
  const [settings, setSettings] = useState({
    notifications: true,
    alertThreshold: 100,
    defaultStation: "bissau-centre",
    theme: "dark",
    autoRefresh: true,
    refreshInterval: 15,
  });

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    
    // Save to localStorage
    const newSettings = { ...settings, [key]: value };
    localStorage.setItem("airquality-settings", JSON.stringify(newSettings));
    
    toast.success("Paramètres sauvegardés");
  };

  useEffect(() => {
    const saved = localStorage.getItem("airquality-settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Paramètres</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label>Notifications</Label>
                <p className="text-xs text-muted-foreground">Recevoir des alertes AQI</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(checked) => handleChange("notifications", checked)}
            />
          </div>

          {/* Alert Threshold */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Gauge className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label>Seuil d'alerte AQI</Label>
                <p className="text-xs text-muted-foreground">
                  Alerter quand l'AQI dépasse {settings.alertThreshold}
                </p>
              </div>
            </div>
            <Slider
              value={[settings.alertThreshold]}
              onValueChange={([value]) => handleChange("alertThreshold", value)}
              min={50}
              max={200}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>50 (Modéré)</span>
              <span>200 (Dangereux)</span>
            </div>
          </div>

          {/* Default Station */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <Label>Station par défaut</Label>
            </div>
            <Select
              value={settings.defaultStation}
              onValueChange={(value) => handleChange("defaultStation", value)}
            >
              <SelectTrigger className="glass">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bissau-centre">Bissau Centre</SelectItem>
                <SelectItem value="bandim">Bandim</SelectItem>
                <SelectItem value="bairro-militar">Bairro Militar</SelectItem>
                <SelectItem value="aeroporto">Aéroport</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Theme */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.theme === "dark" ? (
                <Moon className="w-5 h-5 text-muted-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-muted-foreground" />
              )}
              <div>
                <Label>Thème sombre</Label>
                <p className="text-xs text-muted-foreground">Interface en mode nuit</p>
              </div>
            </div>
            <Switch
              checked={settings.theme === "dark"}
              onCheckedChange={(checked) => handleChange("theme", checked ? "dark" : "light")}
            />
          </div>

          {/* Auto Refresh */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <Label>Actualisation automatique</Label>
                <p className="text-xs text-muted-foreground">
                  Rafraîchir les données toutes les {settings.refreshInterval} min
                </p>
              </div>
              <Switch
                checked={settings.autoRefresh}
                onCheckedChange={(checked) => handleChange("autoRefresh", checked)}
              />
            </div>
            {settings.autoRefresh && (
              <Select
                value={settings.refreshInterval.toString()}
                onValueChange={(value) => handleChange("refreshInterval", parseInt(value))}
              >
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 heure</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
