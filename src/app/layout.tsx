
'use client';

import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import React from 'react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <html lang="ar" dir="rtl">
      <head>
      </head>
      <body className="font-body antialiased bg-background">
        <header className={cn(
          "fixed top-0 left-0 w-full bg-transparent py-4 px-[5%] z-50 flex justify-between items-center transition-colors duration-300 ease-in-out",
          isScrolled && "header-scrolled"
        )}>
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
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white">
                  <Menu className="h-10 w-10" style={{ width: '36px', height: '36px' }} />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/95 backdrop-blur-sm text-white border-primary/20 w-[80vw] p-0">
                <SheetHeader className="p-6 flex-row justify-between items-center border-b border-primary/20">
                   <Link href="/" onClick={() => setOpen(false)}>
                      <Image
                        src="https://i.ibb.co/4gRyhq0D/logo.png"
                        alt="Masar Flow Logo"
                        width={120}
                        height={28}
                      />
                    </Link>
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                  <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="hover:bg-white/10 hover:text-white">
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close Menu</span>
                  </Button>
                </SheetHeader>
                <div className="flex flex-col h-full">
                  <nav className="flex flex-col items-start p-6 gap-6">
                    <Link href="/" onClick={() => setOpen(false)} className="text-xl no-underline hover:text-primary transition-colors w-full pb-4 border-b border-white/10">
                      الرئيسية
                    </Link>
                    <Link href="/services" onClick={() => setOpen(false)} className="text-xl no-underline hover:text-primary transition-colors w-full pb-4 border-b border-white/10">
                      خدماتنا
                    </Link>
                    <a href="/#about-us" onClick={() => setOpen(false)} className="text-xl no-underline hover:text-primary transition-colors w-full pb-4 border-b border-white/10">
                      من نحن
                    </a>
                    <a href="/#contact" onClick={() => setOpen(false)} className="text-xl no-underline hover:text-primary transition-colors w-full">
                      اتصل بنا
                    </a>
                  </nav>
                </div>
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
