import type { Metadata } from "next";
import "./globals.css";
import { StudyProvider } from "@/components/StudyProvider";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "MistoISG | Gazi Üniversitesi İşyeri Hekimliği Sınavı Hazırlık Platformu",
  description:
    "13 Aralık 2026 Gazi Üniversitesi (GAZİÖDM) İşyeri Hekimliği Sınavı için kapsamlı müfredat, klinik vakalar, 2025–2026 güncel mevzuat, aralıklı tekrar kartları ve 50 soruluk deneme sınavları.",
};

// Minimal synchronous FOUC prevention script immediately after <meta name="color-scheme">
// (modern-web-guidance: dark-mode-toggle)
const THEME_INIT_SCRIPT = `(function(){try{var v=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');if(v==="dark"||v==="light"){if(m)m.content=v;document.documentElement.dataset.theme=v;}else{if(m)m.content="light dark";delete document.documentElement.dataset.theme;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <StudyProvider>
          <AppShell>{children}</AppShell>
        </StudyProvider>
      </body>
    </html>
  );
}
