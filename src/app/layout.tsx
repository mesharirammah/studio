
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

  return (
    <html lang="ar" dir="rtl">
      <head>
      </head>
      <body className="font-body antialiased bg-background">
        <header className={cn(
          "absolute top-0 left-0 w-full py-4 px-[5%] z-50 flex justify-between items-center transition-all duration-300 ease-in-out bg-transparent"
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
            <Link href="/" className="text-lg text-white no-underline hover:text-primary transition-colors">
              الرئيسية
            </Link>
            <Link href="/services" className="text-lg text-white no-underline hover:text-primary transition-colors">
              خدماتنا
            </Link>
            <a href="/#about-us" className="text-lg text-white no-underline hover:text-primary transition-colors">
              من نحن
            </a>
            <a href="/#contact" className="text-lg text-white no-underline hover:text-primary transition-colors">
              اتصل بنا
            </a>
          </nav>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Menu className="h-10 w-10" style={{ width: '36px', height: '36px' }} />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white text-black border-primary/20 w-[80vw] p-0">
                <SheetHeader className="p-6 flex-row justify-between items-center border-b border-primary/20">
                   <Link href="/" onClick={() => setOpen(false)}>
                      <Image
                        src="https://i.ibb.co/DPsrjcrN/Blue-and-Orange-Circle-Icon-Business-Logo.jpg"
                        alt="Masar Flow Logo"
                        width={100}
                        height={100}
                      />
                    </Link>
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                  <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="text-black hover:bg-gray-100">
                    <X className="h-10 w-10" />
                    <span className="sr-only">Close Menu</span>
                  </Button>
                </SheetHeader>
                <div className="flex flex-col h-full">
                  <nav className="flex flex-col items-start p-6 gap-6">
                    <Link href="/" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full pb-4 border-b border-gray-200">
                      الرئيسية
                    </Link>
                    <Link href="/services" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full pb-4 border-b border-gray-200">
                      خدماتنا
                    </Link>
                    <a href="/#about-us" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full pb-4 border-b border-gray-200">
                      من نحن
                    </a>
                    <a href="/#contact" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full">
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
