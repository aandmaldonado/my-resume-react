import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ subsets: ['latin'] })

const baseUrl = process.env.NODE_ENV === 'development'
  ? 'http://localhost:3000'
  : 'https://almapi.dev'

export const metadata: Metadata = {
  title: {
    default: 'Álvaro Maldonado | Senior Backend Engineer & Tech Lead',
    template: '%s | Álvaro Maldonado',
  },
  description: 'Senior Backend Engineer & Tech Lead. Modernizo sistemas críticos con Java, Spring Boot, arquitectura hexagonal y microservicios, usando IA donde aporta valor.',
  keywords: [
    'Álvaro Maldonado',
    'Senior Backend Engineer',
    'Tech Lead',
    'Integration Lead',
    'Java',
    'Spring Boot',
    'Microservices',
    'Domain-Driven Design (DDD)',
    'Hexagonal Architecture',
    'Event-Driven Architecture',
    'Apache Kafka',
    'GCP Pub/Sub',
    'API-First',
    'Legacy Modernization',
    'Spec-Driven Development (SDD)',
    'AI-Assisted Development',
  ],
  authors: [
    {
      name: 'Alvaro Maldonado',
      url: 'https://almapi.dev',
    },
  ],
  alternates: {
    canonical: 'https://almapi.dev',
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
  openGraph: {
    title: 'Álvaro Maldonado | Senior Backend Engineer & Tech Lead',
    description: 'Senior Backend Engineer & Tech Lead. Modernizo sistemas críticos con Java, Spring Boot, arquitectura hexagonal y microservicios, usando IA donde aporta valor.',
    url: 'https://almapi.dev',
    siteName: 'Álvaro Maldonado',
    images: [
      {
        url: '/banner.png',
        width: 1024,
        height: 1024,
        alt: 'Álvaro Maldonado — Senior Backend Engineer & Tech Lead',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [
      { url: '/logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  metadataBase: new URL(baseUrl),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preload" href="/logo.png" as="image" type="image/png" />
        <link rel="preconnect" href="https://region1.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className={inter.className}>
        {children}
        <GoogleAnalytics gaId="G-9Q4C2Q448H" />
      </body>
    </html>
  )
}
