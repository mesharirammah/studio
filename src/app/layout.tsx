
'use client';

import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu, X, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { BsEnvelopeFill, BsWhatsapp } from 'react-icons/bs';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const isHomePage = isClient ? pathname === '/' : false;

  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    if (!isClient) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (isHomePage || currentScrollY < lastScrollY || currentScrollY <= 100) {
        setHeaderVisible(true);
      } else {
        setHeaderVisible(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, isHomePage, isClient]);


  const headerClasses = cn(
    "top-0 left-0 w-full py-4 px-[5%] z-50 flex justify-between items-center transition-all duration-300 ease-in-out",
    {
      'absolute bg-transparent': isHomePage,
      'fixed bg-white': !isHomePage,
      'transition-transform duration-300': !isHomePage,
      '-translate-y-full': !isHomePage && !headerVisible,
      'translate-y-0': !isHomePage && headerVisible,
    }
  );

  return (
    <html lang="ar" dir="rtl">
      <head>
      </head>
      <body className="font-body antialiased bg-background">
      {isClient && (
        <header className={headerClasses}>
          <Link href="/">
            <Image
              src={isHomePage ? "https://i.ibb.co/4gRyhq0D/logo.png" : "https://i.ibb.co/DPsrjcrN/Blue-and-Orange-Circle-Icon-Business-Logo.jpg"}
              alt="Masar Flow Logo"
              width={isHomePage ? 150 : 100}
              height={isHomePage ? 35 : 100}
              priority
            />
          </Link>
          <nav className="hidden md:flex gap-[35px]">
            <Link href="/" className={cn("text-lg no-underline hover:text-primary transition-colors", isHomePage ? 'text-white' : 'text-black')}>
              الرئيسية
            </Link>
            <Link href="/services" className={cn("text-lg no-underline hover:text-primary transition-colors", isHomePage ? 'text-white' : 'text-black')}>
              خدماتنا
            </Link>
            <a href="/#about-us" className={cn("text-lg no-underline hover:text-primary transition-colors", isHomePage ? 'text-white' : 'text-black')}>
              من نحن
            </a>
            <a href="/#contact" className={cn("text-lg no-underline hover:text-primary transition-colors", isHomePage ? 'text-white' : 'text-black')}>
              اتصل بنا
            </a>
          </nav>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn("hover:bg-white/10", isHomePage ? 'text-white' : 'text-black hover:bg-gray-100')}>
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
         )}
        <main className={cn(pathname !== '/' && 'pt-28')}>
          {children}
        </main>
        <footer style={{ backgroundColor: '#1A202C', color: '#A0AEC0' }} className="py-12 px-[5%]">
            <div className="max-w-7xl mx-auto grid gap-10" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                
                <div className="space-y-4 text-right">
                    <Image
                        src="https://i.ibb.co/4gRyhq0D/logo.png"
                        alt="Masar Flow Logo"
                        width={150}
                        height={35}
                        className="ml-auto"
                        style={{ height: '35px' }}
                    />
                    <p className="text-sm">
                        مسار فلو: نحول المسارات المعقدة إلى انسيابية حقيقية.
                    </p>
                    <div className="flex justify-end gap-4 mt-5">
                        <a href="#" style={{ color: '#A0AEC0' }} className="hover:text-white"><Youtube size={24} /></a>
                        <a href="#" style={{ color: '#A0AEC0' }} className="hover:text-white"><Twitter size={24} /></a>
                        <a href="#" style={{ color: '#A0AEC0' }} className="hover:text-white"><Instagram size={24} /></a>
                        <a href="#" style={{ color: '#A0AEC0' }} className="hover:text-white"><Facebook size={24} /></a>
                    </div>
                </div>

                <div className="space-y-4 text-right">
                    <h4 className="font-bold text-white text-lg">روابط سريعة</h4>
                    <ul className="space-y-2">
                        <li><Link href="/" className="hover:text-white" style={{ textDecoration: 'none' }}>الرئيسية</Link></li>
                        <li><Link href="/services" className="hover:text-white" style={{ textDecoration: 'none' }}>خدماتنا</Link></li>
                        <li><a href="/#about-us" className="hover:text-white" style={{ textDecoration: 'none' }}>من نحن</a></li>
                        <li><a href="/#contact" className="hover:text-white" style={{ textDecoration: 'none' }}>اتصل بنا</a></li>
                    </ul>
                </div>

                <div className="space-y-4 text-right">
                    <h4 className="font-bold text-white text-lg">تواصل معنا</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center justify-end">
                            <span className="ml-3">support@masarflow.com</span>
                            <BsEnvelopeFill />
                        </li>
                        <li className="flex items-center justify-end">
                            <span className="ml-3">+963 XXX XXX XXX</span>
                            <BsWhatsapp />
                        </li>
                    </ul>
                </div>

            </div>

            <hr style={{ borderColor: '#4A5568', margin: '30px 0 20px' }} />

            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <a href="/privacy-policy" style={{ color: '#A0AEC0', textDecoration: 'none', margin: '0 10px' }} className="hover:text-white">سياسة الخصوصية</a>
                <a href="/terms-and-conditions" style={{ color: '#A0AEC0', textDecoration: 'none', margin: '0 10px' }} className="hover:text-white">الشروط والأحكام</a>
            </div>
            <p className="text-center text-sm">© 2025 مسار فلو. جميع الحقوق محفوظة.</p>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
