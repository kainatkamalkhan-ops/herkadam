import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter, Playfair_Display } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { MailerLiteLoader } from '@/components/mailerlite-loader'
import { MAILERLITE_BOOTSTRAP_SRC } from '@/lib/mailerlite'
import { OPPORTUNITY_TYPES_MARKETING_LIST } from '@/lib/opportunity-constants'
import { SITE_LAUNCHING_SOON } from '@/lib/site-launch'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const brandDisplay = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-brand-family',
  weight: ['500', '600', '700'],
  display: 'swap',
})

const siteUrl = "https://www.herkadam.com";

const liveDescription = `Your central hub for discovering global opportunities including ${OPPORTUNITY_TYPES_MARKETING_LIST} for women worldwide.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_LAUNCHING_SOON ? "Her Kadam — Launching soon" : "Her Kadam",
  description: SITE_LAUNCHING_SOON ? "Her Kadam is launching soon." : liveDescription,
  ...(SITE_LAUNCHING_SOON
    ? {}
    : {
        keywords: [
          'scholarships',
          'fellowships',
          'internships',
          'grants',
          'exchange programs',
          'conferences',
          'women opportunities',
          'global opportunities',
        ],
      }),
  authors: [{ name: "Her Kadam" }],
  ...(SITE_LAUNCHING_SOON
    ? {
        robots: {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        },
      }
    : {}),
  icons: {
    icon: [
      {
        url: "/favicon.png?v=11",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon.ico?v=11",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        url: "/icon.png?v=11",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=11", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Her Kadam",
    description: SITE_LAUNCHING_SOON
      ? "Her Kadam is launching soon."
      : `Discover global opportunities for women — ${OPPORTUNITY_TYPES_MARKETING_LIST}.`,
    type: "website",
    url: siteUrl,
  },
}

export const viewport: Viewport = {
  themeColor: '#6e3a6c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${brandDisplay.variable}`}>
      <body className="font-sans antialiased">
        {!SITE_LAUNCHING_SOON && (
          <>
            <Script
              id="mailerlite-bootstrap"
              src={MAILERLITE_BOOTSTRAP_SRC}
              strategy="beforeInteractive"
            />
            <MailerLiteLoader />
          </>
        )}
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
