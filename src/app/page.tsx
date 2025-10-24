
import { Button } from '@/components/ui/button';
import { HeroSlideshow } from '@/components/hero-slideshow';

export default function Home() {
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

  return (
    <main className="text-foreground">
      <section className="relative h-screen w-full flex items-center justify-center text-center text-white mt-[-89px]">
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
            <a href="#contact">احجز استشارة استراتيجية مجانية</a>
          </Button>
        </div>
      </section>

      <section id="about-us" className="py-20 px-[5%] bg-secondary">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">من نحن</h2>
          <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
            نحن فريق من المبدعين والمطورين الذين يسعون لتقديم أفضل الحلول الرقمية لعملائنا. شغفنا هو تحويل الأفكار إلى واقع ملموس.
          </p>
        </div>
      </section>

      <section id="contact" className="py-20 px-[5%] bg-background">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">اتصل بنا</h2>
          <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
            هل لديك فكرة مشروع؟ تواصل معنا اليوم لبدء المحادثة.
          </p>
           <Button variant="outline" className="mt-8">
            تواصل معنا الآن
          </Button>
        </div>
      </section>
    </main>
  );
}
