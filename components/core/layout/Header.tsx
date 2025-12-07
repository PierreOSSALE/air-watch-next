// components/core/layout/Header.tsx

"use client"; // 👈 OBLIGATOIRE : Utilisé pour les hooks d'état (useState) et de navigation (usePathname)

import { useState } from "react";
// Remplacement des imports de 'react-router-dom' par 'next/link' et 'next/navigation'
import Link from "next/link";
import { usePathname } from "next/navigation"; 

// Les autres imports restent inchangés
import { Wind, Bell, Settings, Menu, X } from "lucide-react";
import { Button } from "@/components/core/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/core/ui/sheet";
import { NotificationsPanel } from "@/components/features/NotificationsPanel";
import { SettingsDialog } from "@/components/features/SettingsDialog";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Prévisions", path: "/forecasts" },
  { label: "Historique", path: "/history" },
];

export const Header = () => {
  // Remplacement de useLocation()
  const pathname = usePathname(); // 👈 Hook Next.js pour obtenir le chemin actuel
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="glass-strong sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo Link : Utilise Link de next/link et href={...} */}
        <Link href="/" className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Wind className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">AirQuality</h1>
            <p className="text-xs text-muted-foreground">Tunisie</p>
          </div>
        </Link>
        
        {/* Navigation Bureau */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              // Remplacement de 'to' par 'href'
              href={item.path} 
              className={cn(
                "text-sm transition-colors",
                // Remplacement de 'location.pathname' par 'pathname'
                pathname === item.path
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        
        {/* Boutons d'actions (notifications, paramètres, menu mobile) */}
        <div className="flex items-center gap-2">
          {/* ... (Boutons de Notifications et Paramètres inchangés) ... */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => setNotificationsOpen(true)}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setSettingsOpen(true)}
          >
            <Settings className="w-5 h-5" />
          </Button>
          
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass-strong w-72">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    // Remplacement de 'to' par 'href'
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-lg py-2 px-4 rounded-lg transition-colors",
                      // Remplacement de 'location.pathname' par 'pathname'
                      pathname === item.path
                        ? "bg-primary/10 text-foreground font-medium"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <NotificationsPanel open={notificationsOpen} onOpenChange={setNotificationsOpen} />
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
    </header>
  );
};