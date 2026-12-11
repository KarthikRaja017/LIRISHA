import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { SiteShell } from "@/components/layout/SiteShell";
import { SettingsProvider } from "@/context/SettingsContext";
import { FadeInObserver } from "@/components/smartphoto/FadeInObserver";
import { SEO_KEYWORDS } from "@/lib/seo";
import { getServices, getSettings } from "@/lib/api/content";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#160819",
};

export const metadata: Metadata = {
  title: "Outsource Image Editing Services | Photo Editing Services Company - One Nine",
  description:
    "One Nine is a trusted image editing company offering outsourcing photo editing services globally: Real estate photo editing, HDR blending, sky replacement, digital declutter, day to twilight, virtual staging, 360 virtual staging, portrait retouching, clipping path service, background removal, ecommerce product photo editing, 360 panorama photo editor, wedding photo editing, and image enhancement.",
  keywords: SEO_KEYWORDS,
  icons: {
    icon: [
      { url: "/favicon.png?v=2", type: "image/png" },
      { url: "/favicon.ico?v=2" },
    ],
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [initialSettings, initialServices] = await Promise.all([
    getSettings(),
    getServices(),
  ]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <link rel="stylesheet" href="/css/fonts.css" />
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/all.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/new-template.css" />
        <link rel="stylesheet" href="/css/support-style.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/homepage.css" />
        <link rel="stylesheet" href="/css/contact-us.css" />
        <link rel="stylesheet" href="/css/about-us.css" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="font-sans antialiased text-[var(--text-primary)] bg-[var(--background)]" suppressHydrationWarning>
        <AuthProvider>
          <SettingsProvider initialSettings={initialSettings}>
            <FadeInObserver />
            <SiteShell initialServices={initialServices}>{children}</SiteShell>
          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
