
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { HeroSlideshow } from '@/components/hero-slideshow';
import { Bot, BrainCircuit, Puzzle, ClipboardList, XCircle, CheckCircle2, BarChart, Boxes, Smile, Database, Cpu, Users, Handshake } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BsEnvelopeFill, BsWhatsapp } from 'react-icons/bs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Home() {
  const [formStatus, setFormStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const heroImages = [
    {
      src: 'https://i.ibb.co/zHh55nJL/hero-integration-jpg.jpg',
      alt: 'Integration',
    },
    {
      src: 'https://i.ibb.co/TMV1T8gD/hero-automation-jpg.jpg',
      alt: 'Automation',
    },
    {
      src: 'https://i.ibb.co/KjXtckCg/hero-ai-jpg.jpg',
      alt: 'AI',
    },
  ];

  const comparisonData = [
    {
      problem: "المهام اليدوية تستهلك وقت الموظفين",
      solution: "أتمتة المهام اليومية وتوفير وقت الفريق",
    },
    {
      problem: "الرسائل تضيع والعملاء يتسربون",
      solution: "روبوتات محادثة ذكية ترد مباشر وتتابع العملاء",
    },
    {
      problem: "عمليات مشتتة ومكررة بين الفريق",
      solution: "سير عمل ذكي ومتكامل يربط بين جميع الأدوات",
    },
    {
      problem: "صعوبة في توليد محتوى تسويقي فعال",
      solution: "إنشاء محتوى جذاب باستخدام أدوات الذكاء الاصطناعي",
    },
    {
      problem: "مشاكل في متابعة العملاء المحتملين",
      solution: "نظام متابعة أوتوماتيكي يرسل عروض وتنبيهات",
    },
    {
      problem: "نقص في تحليل البيانات الدقيقة",
      solution: "تقارير لحظية تساعد في اتخاذ القرارات أسرع",
    },
    {
      problem: "حاجتك لتوظيف موظفين جدد",
      solution: "أتمتة تغنيك عن التوسع غير الضروري للفريق",
    },
    {
      problem: "إعلانات غير فعالة وتكاليف عالية",
      solution: "نظام ذكي يستهدف العملاء المحتملين تلقائياً ويقلل التكاليف",
    },
  ];

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('submitting');
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        setFormStatus('success');
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };


  return (
    <>
      <main className="text-foreground">
        <section className="relative h-screen w-full flex items-center justify-center text-center text-white">
          <HeroSlideshow images={heroImages} />
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="relative z-20 px-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">
              نظام عملك الجديد أكثر ذكاءً وأقل تعقيداً
            </h1>
            <p className="mt-8 text-lg md:text-xl max-w-3xl mx-auto">
              مهمتنا في "مسار فلو" هي تحويل "المسارات" المعقدة إلى "انسيابية" حقيقية. نستخدم الأتمتة والذكاء الاصطناعي لربط أنظمتك الرقمية وبناء مسارات عمل ذكية
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/services">اكتشف الحلول الذكية</Link>
            </Button>
          </div>
        </section>

        <section id="solutions" className="py-20 px-[5%] bg-background">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              حلولنا المتكاملة لنمو أعمالك
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card text-card-foreground p-8 rounded-lg shadow-md text-center transition-transform duration-300 ease-in-out hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mx-auto mb-6 flex items-center justify-center">
                <Bot className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-headline mb-3">الأتمتة الذكية</h3>
              <p className="text-muted-foreground">نحول عملياتك اليدوية المتكررة إلى عمليات مؤتمتة بالكامل، مما يحرر وقت فريقك للتركيز على المهام الاستراتيجية.</p>
            </div>
            <div className="bg-card text-card-foreground p-8 rounded-lg shadow-md text-center transition-transform duration-300 ease-in-out hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mx-auto mb-6 flex items-center justify-center">
                <BrainCircuit className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-headline mb-3">الذكاء الاصطناعي التطبيقي</h3>
              <p className="text-muted-foreground">نسخّر الذكاء الاصطناعي لعملك: من تحليل البيانات لاتخاذ قرارات أفضل، إلى صناعة محتوى مؤثر وحملات تسويقية ذكية، وصولاً لإنجاز المهام المعقدة بكفاءة.</p>
            </div>
            <div className="bg-card text-card-foreground p-8 rounded-lg shadow-md text-center transition-transform duration-300 ease-in-out hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mx-auto mb-6 flex items-center justify-center">
                <Puzzle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-headline mb-3">تصميم الأنظمة والتكامل</h3>
              <p className="text-muted-foreground">نصمم لك المركز الرئيسي لعملياتك الرقمية، ونربط جميع أنظمتك وتطبيقاتك في منصة واحدة متكاملة وسهلة الاستخدام.</p>
            </div>
            <div className="bg-card text-card-foreground p-8 rounded-lg shadow-md text-center transition-transform duration-300 ease-in-out hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mx-auto mb-6 flex items-center justify-center">
                <ClipboardList className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-headline mb-3">الاستشارات الاستراتيجية</h3>
              <p className="text-muted-foreground">نبدأ بفهم عمق أهدافك وتحدياتك لنقدم لك استراتيجية رقمية مخصصة تضمن تحقيق أفضل النتائج.</p>
            </div>
          </div>
          <div className="text-center mt-16">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
              <Link href="/services">عرض جميع الخدمات والحلول</Link>
            </Button>
          </div>
        </section>

        <section id="comparison" className="py-20 px-[5%] bg-secondary">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              قبل وبعد: كيف نغير طريقة عملك
            </h2>
          </div>
          <div className="max-w-6xl mx-auto border border-border rounded-lg overflow-hidden shadow-lg">
            <div className="grid grid-cols-2 bg-card">
              <div className="p-4">
                <h3 className="text-xl font-bold text-red-600 flex items-center justify-center gap-2">
                  <XCircle className="text-red-600" />
                  المشكلة التقليدية
                </h3>
              </div>
              <div className="p-4 border-r border-border">
                <h3 className="text-xl font-bold text-green-600 flex items-center justify-center gap-2">
                  <CheckCircle2 className="text-green-600" />
                  الحل مع مسار فلو
                </h3>
              </div>
            </div>
            {comparisonData.map((item, index) => (
              <div key={index} className={`grid grid-cols-2 ${index % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                <div className="p-4 flex items-center gap-3">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                  <p>{item.problem}</p>
                </div>
                <div className="p-4 border-r border-border flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <p>{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
              <Link href="/#contact">الحصول على استشارة استراتيجية مجانية</Link>
            </Button>
          </div>
        </section>

        <section id="why-us" className="py-20 px-[5%] bg-background">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              لماذا تختار مسار فلو؟
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              لأننا نركز على النتائج الحقيقية، وليس فقط الأدوات.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <BarChart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-headline mb-2">توفير فوري في التكاليف</h4>
                  <p className="text-muted-foreground">منهجيتنا توفر عليك آلاف الدولارات التي قد تنفقها على توظيف فريق كامل أو شراء أدوات متعددة لن تستخدمها بالكامل.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Boxes className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-headline mb-2">نمو قابل للتوسع</h4>
                  <p className="text-muted-foreground">نمكّن فريقك الصغير من تحقيق إنجازات كبيرة، ونبني لك أنظمة تنمو معك خطوة بخطوة دون الحاجة لزيادة عدد الموظفين.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Smile className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-headline mb-2">تحسين رضا العملاء</h4>
                  <p className="text-muted-foreground">الأتمتة الذكية تقلل الأخطاء البشرية وتسرّع زمن الاستجابة، مما يضمن تجربة سلسة وإيجابية لعملائك في كل مرة.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-headline mb-2">قرارات مبنية على البيانات</h4>
                  <p className="text-muted-foreground">الذكاء الاصطناعي يحلل بياناتك ويقدم لك رؤى دقيقة تساعدك على اتخاذ قرارات استراتيجية بثقة وسرعة.</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center max-w-[450px] mx-auto">
               <Image
                  src="https://i.ibb.co/dwDjMxRX/image.png"
                  alt="Masar Flow Methodology"
                  width={500}
                  height={500}
                  className="rounded-lg shadow-lg w-full"
                />
            </div>
          </div>
        </section>

        <section id="about-us" className="py-20 px-[5%] bg-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-800">
              من نحن
            </h2>
          </div>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold font-headline text-gray-700">
              شغفنا هو تبسيط تعقيدات عملك
            </h3>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              تأسست 'مسار فلو' من شغف حقيقي بمساعدة الشركات على التحرر من العمليات الروتينية والتركيز على الابتكار. أنا هنا لأكون شريكك التقني الذي يفهم رؤيتك ويحولها إلى نظام عمل انسيابي وذكي.
            </p>
          </div>
          <div className="max-w-4xl mx-auto mt-16 space-y-12">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-right">
              <div className="text-primary flex-shrink-0">
                <Cpu size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline text-gray-800 mb-2">أدوات للتمكين، لا للاستبدال</h3>
                <p className="text-gray-600">
                  نؤمن بأن الأتمتة والذكاء الاصطناعي هي أدوات لتمكين فريقك، وليست بديلاً عنه. هدفنا هو تحرير طاقاتهم الإبداعية من خلال التخلص من المهام المتكررة، مما يفتح المجال أمام النمو الحقيقي.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-right">
              <div className="text-primary flex-shrink-0">
                <Users size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline text-gray-800 mb-2">نعمل معك مباشرة</h3>
                <p className="text-gray-600">
                  أعمل معك شخصياً لفهم تحدياتك الفريدة وأهدافك. لا توجد حلول جاهزة هنا، بل استراتيجيات مخصصة مصممة لتناسب احتياجات عملك بدقة.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-right">
              <div className="text-primary flex-shrink-0">
                <Handshake size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline text-gray-800 mb-2">أكثر من مجرد أنظمة</h3>
                <p className="text-gray-600">
                  هدفي ليس فقط بناء الأنظمة، بل بناء شراكة حقيقية. أقدم لك الدعم والاستشارة المستمرة لضمان أن الحلول التي نطورها تنمو وتتكيف مع تطور أعمالك.
                </p>
              </div>
            </div>
          </div>
          <div className="text-center mt-20">
            <p className="font-bold text-xl text-gray-800">مشاري الرماح</p>
            <p className="text-gray-500">مؤسس مسار فلو</p>
          </div>
        </section>

        <section id="contact" className="py-20 px-[5%] bg-background">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">احجز استشارتك المجانية</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              املأ النموذج أدناه وسنتواصل معك قريباً، أو استخدم معلومات الاتصال المباشر.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-center md:text-right">
                <h3 className="text-2xl font-bold font-headline">أو تواصل مباشرة</h3>
                <div className="flex flex-col items-center md:items-start gap-4">
                  <a href="mailto:support@masarflow.com" className="flex items-center gap-4 text-lg hover:text-primary transition-colors">
                    <BsEnvelopeFill className="text-primary" size="1.5em" />
                    <span>support@masarflow.com</span>
                  </a>
                  <a href="https://wa.me/963XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-lg hover:text-primary transition-colors">
                    <BsWhatsapp className="text-primary" size="1.5em" />
                    <span>+963 XXX XXX XXX</span>
                  </a>
                </div>
                <p className="text-sm text-muted-foreground mt-4">نفضل استخدام الفورم للاستشارات التفصيلية.</p>
            </div>
            <div className="w-full">
              <Card className="bg-card shadow-lg w-full">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold">أرسل تفاصيل مشروعك</CardTitle>
                </CardHeader>
                <CardContent>
                  {formStatus === 'success' ? (
                    <div className="text-center p-8">
                      <h3 className="text-2xl font-bold text-green-600 mb-4">تم الإرسال بنجاح!</h3>
                      <p>شكراً لك! تم إرسال طلب الاستشارة بنجاح وسنتواصل معك قريباً.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} action="https://formspree.io/f/movparoa" method="POST" className="space-y-6">
                      <div>
                        <label htmlFor="name-contact" className="block text-sm font-medium text-right mb-1">الاسم</label>
                        <Input type="text" id="name-contact" name="name" required className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="email-contact" className="block text-sm font-medium text-right mb-1">البريد الإلكتروني</label>
                        <Input type="email" id="email-contact" name="email" required className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="phone-contact" className="block text-sm font-medium text-right mb-1">رقم الهاتف (اختياري)</label>
                        <Input type="tel" id="phone-contact" name="phone" className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="message-contact" className="block text-sm font-medium text-right mb-1">رسالة موجزة</label>
                        <Textarea id="message-contact" name="message" rows={4} required className="w-full"></Textarea>
                      </div>
                      <Button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                        {formStatus === 'submitting' ? 'جارٍ الإرسال...' : 'أرسل طلب الاستشارة'}
                      </Button>
                      {formStatus === 'error' && (
                        <p className="text-red-500 text-center mt-4">حدث خطأ. يرجى المحاولة مرة أخرى.</p>
                      )}
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A202C] text-gray-400 py-12 px-[5%]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-right">
          
          <div className="space-y-4">
            <Image
              src="https://i.ibb.co/4gRyhq0D/logo.png"
              alt="Masar Flow Logo"
              width={150}
              height={35}
              className="ml-auto"
            />
            <p className="text-sm">
              مسار فلو: نحول المسارات المعقدة إلى انسيابية حقيقية.
            </p>
            <div className="flex justify-end space-x-4 space-x-reverse mt-4">
              <a href="#" className="hover:text-white"><Facebook size={24} /></a>
              <a href="#" className="hover:text-white"><Instagram size={24} /></a>
              <a href="#" className="hover:text-white"><Twitter size={24} /></a>
              <a href="#" className="hover:text-white"><Youtube size={24} /></a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white text-lg">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-white">الرئيسية</Link></li>
              <li><Link href="/services" className="hover:text-white">خدماتنا</Link></li>
              <li><a href="/#about-us" className="hover:text-white">من نحن</a></li>
              <li><a href="/#contact" className="hover:text-white">اتصل بنا</a></li>
            </ul>
          </div>

          <div className="space-y-4">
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

        <div className="mt-8 pt-8 border-t border-gray-700 text-sm">
          <div className="text-center mb-4">
              <Link href="/privacy-policy" className="mx-2 hover:text-white">سياسة الخصوصية</Link>
              <Link href="/terms-and-conditions" className="mx-2 hover:text-white">الشروط والأحكام</Link>
          </div>
          <p className="text-center">© 2025 مسار فلو. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </>
  );
}
