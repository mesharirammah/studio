import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Masar Flow',
  description: 'Masar Flow - Your path to digital excellence.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <header className="absolute top-0 left-0 w-full bg-transparent py-4 px-[5%] z-50 flex justify-between items-center">
          <Link href="/">
            <Image
              src="https://i.ibb.co/4gRyhq0D/logo.png"
              alt="Masar Flow Logo"
              width={150}
              height={35}
              priority
            />
          </Link>
          <nav className="flex gap-[35px]">
            <Link href="/" className="text-white text-lg no-underline hover:text-primary transition-colors">
              الرئيسية
            </Link>
            <Link href="/services" className="text-white text-lg no-underline hover:text-primary transition-colors">
              خدماتنا
            </Link>
            <a href="/#about-us" className="text-white text-lg no-underline hover:text-primary transition-colors">
              من نحن
            </a>
            <a href="/#contact" className="text-white text-lg no-underline hover:text-primary transition-colors">
              اتصل بنا
            </a>
          </nav>
        </header>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
