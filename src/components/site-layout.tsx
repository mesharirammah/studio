'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu, X, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { BsEnvelopeFill, BsWhatsapp } from 'react-icons/bs';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Track scroll position for homepage
  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 50);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Determine header styles based on page and scroll state
  const isHeaderWhite = !isHomePage || (isHomePage && scrolled);
  const isHeaderTransparent = isHomePage && !scrolled;

  const headerClasses = cn(
    "fixed top-0 left-0 w-full py-3 px-[5%] z-50 flex justify-between items-center transition-all duration-300 ease-in-out",
    {
      'bg-transparent': isHeaderTransparent,
      'shadow-md': isHeaderWhite,
    }
  );

  const headerStyle = isHeaderWhite ? { backgroundColor: '#F8FAFC' } : {};

  return (
    <>
      <header className={headerClasses} style={headerStyle}>
        <Link href="/">
          <Image
            src={isHeaderTransparent ? "/images/logos/logo-white.png" : "/images/logos/logo-blue.png"}
            alt="شعار مسار فلو - حلول الأتمتة والذكاء الاصطناعي"
            width={150}
            height={35}
            priority
            className="transition-opacity duration-300"
          />
        </Link>
        <nav className="hidden md:flex gap-[35px]">
          <Link href="/" className={cn("text-lg no-underline hover:text-primary transition-colors", isHeaderTransparent ? 'text-white' : 'text-[#1A202C]')}>
            الرئيسية
          </Link>
          <Link href="/services" className={cn("text-lg no-underline hover:text-primary transition-colors", isHeaderTransparent ? 'text-white' : 'text-[#1A202C]')}>
            خدماتنا
          </Link>
          <Link href="/#about-us" className={cn("text-lg no-underline hover:text-primary transition-colors", isHeaderTransparent ? 'text-white' : 'text-[#1A202C]')}>
            من نحن
          </Link>
          <Link href="/#contact" className={cn("text-lg no-underline hover:text-primary transition-colors", isHeaderTransparent ? 'text-white' : 'text-[#1A202C]')}>
            اتصل بنا
          </Link>
        </nav>
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn("hover:bg-white/10", isHeaderTransparent ? 'text-white' : 'text-[#1A202C] hover:bg-gray-100')}>
                <Menu className="h-10 w-10" style={{ width: '36px', height: '36px' }} />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white text-black border-primary/20 w-[80vw] p-0">
              <SheetHeader className="p-6 flex-row justify-between items-center border-b border-primary/20">
                 <Link href="/" onClick={() => setOpen(false)}>
                    <Image
                      src="/images/logos/logo-blue.png"
                      alt="شعار مسار فلو - حلول الأتمتة والذكاء الاصطناعي"
                      width={150}
                      height={35}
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
                  <Link href="/#about-us" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full pb-4 border-b border-gray-200">
                    من نحن
                  </Link>
                  <Link href="/#contact" onClick={() => setOpen(false)} className="text-xl text-black no-underline hover:text-primary transition-colors w-full">
                    اتصل بنا
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main className={cn(pathname === '/' ? '' : 'pt-28')}>
        {children}
      </main>
      <footer style={{ backgroundColor: '#1A202C', color: '#A0AEC0' }} className="py-12 px-[5%]">
          <div className="max-w-7xl mx-auto grid gap-10" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
              
              <div className="space-y-4">
                  <Image
                      src="https://i.ibb.co/4gRyhq0D/logo.png"
                      alt="شعار مسار فلو - حلول الأتمتة والذكاء الاصطناعي"
                      width={150}
                      height={35}
                  />
                  <p className="text-sm">
                      مسار فلو: نحول المسارات المعقدة إلى انسيابية حقيقية.
                  </p>
                  <div className="flex gap-4 mt-5">
                      <a href="https://www.youtube.com/channel/UC4Vz79S6jNzA_gZ4nMIcDBw" target="_blank" rel="noopener noreferrer" style={{ color: '#A0AEC0' }} className="social-icon-link"><Youtube size={24} /></a>
                      <a href="https://x.com/masarflow" target="_blank" rel="noopener noreferrer" style={{ color: '#A0AEC0' }} className="social-icon-link"><Twitter size={24} /></a>
                      <a href="https://www.instagram.com/masarflow/" target="_blank" rel="noopener noreferrer" style={{ color: '#A0AEC0' }} className="social-icon-link"><Instagram size={24} /></a>
                      <a href="https://www.facebook.com/share/1A6YBqDaYv/" target="_blank" rel="noopener noreferrer" style={{ color: '#A0AEC0' }} className="social-icon-link"><Facebook size={24} /></a>
                  </div>
              </div>

              <div className="space-y-4">
                  <h4 className="font-bold text-white text-lg">روابط سريعة</h4>
                  <ul className="space-y-2">
                      <li><Link href="/" className="footer-link" style={{ textDecoration: 'none' }}>الرئيسية</Link></li>
                      <li><Link href="/services" className="footer-link" style={{ textDecoration: 'none' }}>خدماتنا</Link></li>
                      <li><Link href="/#about-us" className="footer-link" style={{ textDecoration: 'none' }}>من نحن</Link></li>
                      <li><Link href="/#contact" className="footer-link" style={{ textDecoration: 'none' }}>اتصل بنا</Link></li>
                  </ul>
              </div>

              <div className="space-y-4">
                  <h4 className="font-bold text-white text-lg">تواصل معنا</h4>
                  <ul className="space-y-3">
                      <li className="flex items-center gap-3">
                          <BsEnvelopeFill />
                          <span>support@masarflow.com</span>
                      </li>
                      <li className="flex items-center gap-3">
                          <BsWhatsapp />
                          <span>+963 XXX XXX XXX</span>
                      </li>
                  </ul>
              </div>

          </div>

          <hr style={{ borderColor: '#4A5568', margin: '30px 0 20px' }} />

          <div className="text-center mb-[15px]">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-white no-underline mx-2">سياسة الخصوصية</Link>
              <Link href="/terms-and-conditions" className="text-gray-400 hover:text-white no-underline mx-2">الشروط والأحكام</Link>
          </div>
          <p className="text-center text-sm">© 2025 مسار فلو. جميع الحقوق محفوظة.</p>
      </footer>
    </>
  );
}
