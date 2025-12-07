// app/layout.tsx
import type { Metadata } from "next";
import { inter, manrope } from "@/components/core/ui/fonts/fonts";
import "@/styles/globals.css";
import { Toaster } from "@/components/core/ui/toaster";
import { Sonner } from "@/components/core/ui/sonner";
import Providers from "@/components/core/providers/providers";
import Chatbot from "@/components/features/Chatbot";

export const metadata: Metadata = {
  title: "Air Watch Next | Surveillance de la Qualité de l'Air",
  description:
    "Plateforme complète de surveillance et de prévisions de la qualité de l'air.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body className="font-sans">
        <Providers>
          {children}
          <Chatbot />
          <Toaster />
          <Sonner position="bottom-right" />
        </Providers>
      </body>
    </html>
  );
}
