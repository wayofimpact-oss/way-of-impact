// app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/config/site';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'Way of Impact — Architectural & Editorial Studio',
    template: '%s | Way of Impact',
  },
  description: SITE_CONFIG.description,
  keywords: ['Design Studio', 'Architecture', 'Apple', 'A24', 'Editorial', 'Minimalism', 'Gods Baby'],
  authors: [{ name: 'Way of Impact' }],
  creator: 'Way of Impact',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.domain,
    title: 'Way of Impact — Architectural & Editorial Studio',
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.artworkUrl,
        width: 1200,
        height: 630,
        alt: "GOD'S BABY Artwork",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Way of Impact — Architectural & Editorial Studio',
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.artworkUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}${SITE_CONFIG.artworkUrl}`,
    sameAs: [
      SITE_CONFIG.socials.twitter,
      SITE_CONFIG.socials.youtube,
      SITE_CONFIG.socials.instagram,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'contact@wayofimpact.com',
      contactType: 'customer service',
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-foreground selection:text-background font-sans">
        <Navbar />
        <main className="min-h-screen pt-24 md:pt-32">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}