import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { SiteShell } from "@/components/layout/SiteShell";
import { SettingsProvider } from "@/context/SettingsContext";
import { FadeInObserver } from "@/components/smartphoto/FadeInObserver";
import { SEO_KEYWORDS, SITE_URL } from "@/lib/seo";
import { getServices, getSettings } from "@/lib/api/content";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#160819",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Outsource Image Editing Services | Photo Editing Services Company - One Nine",
  description:
    "One Nine is a trusted image editing company offering outsourcing photo editing services globally: Real estate photo editing, HDR blending, sky replacement, digital declutter, day to twilight, virtual staging, 360 virtual staging, portrait retouching, clipping path service, background removal, ecommerce product photo editing, 360 panorama photo editor, wedding photo editing, and image enhancement.",
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Outsource Image Editing Services | One Nine Image Editing Services",
    description:
      "Trusted global photo editing outsourcing company for real estate HDR, 360 virtual staging, clipping paths, portrait retouching, and e-commerce product imagery.",
    url: SITE_URL,
    siteName: "One Nine Image Editing Services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Outsource Image Editing Services | One Nine Image Editing Services",
    description:
      "Real estate photo editing, 360 virtual staging, clipping path, portrait retouching, and e-commerce post-production in 12–24 hours.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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

  let dynamicLocations: { title?: string; address?: string }[] = [];
  const rawLocsJson = initialSettings?.footer_locations_json?.value;
  if (rawLocsJson) {
    try {
      const parsed = JSON.parse(rawLocsJson);
      if (Array.isArray(parsed)) dynamicLocations = parsed;
    } catch {}
  }

  const socialUrls = [
    initialSettings?.footer_social_facebook?.value,
    initialSettings?.footer_social_instagram?.value,
    initialSettings?.footer_social_twitter?.value,
    initialSettings?.footer_social_linkedin?.value,
    initialSettings?.footer_social_pinterest?.value,
  ]
    .map((u) => (u || "").trim())
    .filter((u) => /^https?:\/\//i.test(u));

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "One Nine Image Editing Services",
    alternateName: "One Nine Image Services",
    url: SITE_URL,
    logo: `${SITE_URL}/images/lirisha-logo-header.png`,
    email: initialSettings?.contact_email?.value || "info@onenineimageservices.com",
    telephone: initialSettings?.contact_phone?.value || "1-855-695-6028",
    description:
      "Outsourced photo editing company delivering real estate HDR blending, 360 virtual staging, clipping paths, portrait retouching, e-commerce imagery, and wedding post-production.",
    ...(dynamicLocations.length > 0
      ? {
          address: dynamicLocations
            .filter((loc) => loc?.address)
            .map((loc) => ({
              "@type": "PostalAddress",
              name: loc.title || "Office",
              streetAddress: loc.address,
            })),
        }
      : {}),
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
    serviceType: [
      "Real Estate Photo Editing",
      "360 Virtual Staging",
      "Virtual Staging Services",
      "Clipping Path Services",
      "Portrait Retouching",
      "E-Commerce Product Photo Editing",
      "Wedding Photo Post Processing",
    ],
  };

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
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
