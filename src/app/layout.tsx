
'use client';

import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import React from 'react';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = React.useState(false);
  return (
    <html lang="ar" dir="rtl">
      <head>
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
          <nav className="hidden md:flex gap-[35px]">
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
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-white" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/90 backdrop-blur-sm text-white border-primary/20">
                <nav className="flex flex-col items-center justify-center h-full gap-8">
                  <Link href="/" onClick={() => setOpen(false)} className="text-2xl no-underline hover:text-primary transition-colors">
                    الرئيسية
                  </Link>
                  <Link href="/services" onClick={() => setOpen(false)} className="text-2xl no-underline hover:text-primary transition-colors">
                    خدماتنا
                  </Link>
                  <a href="/#about-us" onClick={() => setOpen(false)} className="text-2xl no-underline hover:text-primary transition-colors">
                    من نحن
                  </a>
                  <a href="/#contact" onClick={() => setOpen(false)} className="text-2xl no-underline hover:text-primary transition-colors">
                    اتصل بنا
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </header>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
