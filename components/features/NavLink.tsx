// components/features/NavLink.tsx

"use client"; 

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils"; // Pour la fusion des classes Tailwind

// Définition des types pour un meilleur typage
interface NavLinkProps extends React.ComponentProps<typeof Link> {
  href: string; // Lien est obligatoire
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
}

/**
 * Composant de lien de navigation pour Next.js qui détecte si le lien est actif.
 * Remplace la fonctionnalité de NavLink de react-router-dom.
 */
export const NavLink = ({
  href,
  children,
  className,
  // Classe par défaut pour l'état actif (vous pouvez l'ajuster)
  activeClassName = "text-foreground font-medium", 
  ...props
}: NavLinkProps) => {
  
  const pathname = usePathname();
  
  // Logique pour déterminer l'état actif:
  // 1. Correspondance exacte pour le chemin racine ('/').
  // 2. Le chemin actuel (pathname) commence par le chemin du lien (href) pour les sous-routes.
  const isActive = 
    (href === "/" && pathname === "/") || 
    (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        className,
        // Applique activeClassName si le lien est actif
        isActive ? activeClassName : "text-muted-foreground hover:text-primary" 
      )}
      {...props}
    >
      {children}
    </Link>
  );
};

export default NavLink;