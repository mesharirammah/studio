import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <main className="text-foreground">
      <section className="relative h-screen w-full flex items-center justify-center text-center text-white">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0"
            data-ai-hint={heroImage.imageHint}
            priority
            />
        )}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative z-20 px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline">
            مسار فلو - Masar Flow
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            نحن نرسم مسارك نحو التميز الرقمي، ونقدم حلولاً مبتكرة لنمو أعمالك.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#contact">ابدأ رحلتك معنا</a>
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
