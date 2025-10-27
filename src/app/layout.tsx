
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SiteLayout } from '@/components/site-layout';

export const metadata: Metadata = {
  title: {
    default: 'مسار فلو | أتمتة وذكاء اصطناعي للأعمال',
    template: '%s | مسار فلو'
  },
  description: 'مسار فلو يساعد الشركات على تحويل عملياتها باستخدام حلول الأتمتة والذكاء الاصطناعي المخصصة لزيادة الكفاءة والنمو.',
  keywords: ['أتمتة أعمال', 'ذكاء اصطناعي', 'استشارات تقنية', 'مسار فلو', 'تحسين العمليات', 'روبوتات محادثة', 'تكامل الأنظمة', 'تحليل البيانات'],
  authors: [{ name: 'مسار فلو' }],
  creator: 'مسار فلو',
  publisher: 'مسار فلو',
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://masarflow.com',
    siteName: 'مسار فلو',
    title: 'مسار فلو | أتمتة وذكاء اصطناعي للأعمال',
    description: 'مسار فلو يساعد الشركات على تحويل عملياتها باستخدام حلول الأتمتة والذكاء الاصطناعي المخصصة لزيادة الكفاءة والنمو.',
    images: [
      {
        url: '/images/logos/logo-blue.png',
        width: 1200,
        height: 630,
        alt: 'مسار فلو - أتمتة وذكاء اصطناعي',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مسار فلو | أتمتة وذكاء اصطناعي للأعمال',
    description: 'مسار فلو يساعد الشركات على تحويل عملياتها باستخدام حلول الأتمتة والذكاء الاصطناعي المخصصة لزيادة الكفاءة والنمو.',
    images: ['/images/logos/logo-blue.png'],
    creator: '@masarflow',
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/images/icons/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/icons/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/images/icons/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'مسار فلو',
              alternateName: 'Masar Flow',
              url: 'https://www.masarflow.com',
              logo: 'https://www.masarflow.com/images/logos/logo-blue.png',
              description: 'مسار فلو يساعد الشركات على تحويل عملياتها باستخدام حلول الأتمتة والذكاء الاصطناعي المخصصة لزيادة الكفاءة والنمو.',
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'support@masarflow.com',
                contactType: 'customer service',
                availableLanguage: ['ar', 'en']
              },
              sameAs: [
                'https://www.youtube.com/channel/UC4Vz79S6jNzA_gZ4nMIcDBw',
                'https://x.com/masarflow',
                'https://www.instagram.com/masarflow/',
                'https://www.facebook.com/share/1A6YBqDaYv/'
              ],
              areaServed: {
                '@type': 'Country',
                name: 'Syria'
              },
              serviceType: [
                'أتمتة الأعمال',
                'الذكاء الاصطناعي',
                'تكامل الأنظمة',
                'الاستشارات التقنية'
              ]
            })
          }}
        />
      </head>
      <body className="font-body antialiased bg-background">
        <SiteLayout>{children}</SiteLayout>
        <Toaster />
      </body>
    </html>
  );
}
