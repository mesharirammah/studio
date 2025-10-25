
import { Button } from "@/components/ui/button";
import { Bot, BrainCircuit, Puzzle, ClipboardList } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "الأتمتة الذكية: حرر فريقك من المهام المتكررة",
    description: "نحول عملياتك اليدوية المتكررة إلى عمليات مؤتمتة بالكامل، مما يحرر وقت فريقك للتركيز على المهام الاستراتيجية.",
    solutions: [
      "بناء وتدريب روبوتات المحادثة (Chatbots).",
      "أتمتة المهام الروتينية (إدخال البيانات، التقارير).",
      "تصميم وتطبيق سير عمل ذكي (Workflows).",
    ],
    icon: <Bot className="w-12 h-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1555255707-c07969ad7200?q=80&w=1932&auto=format&fit=crop",
    imageAlt: "Automation process flowchart",
  },
  {
    title: "الذكاء الاصطناعي التطبيقي: أدوات ذكية لنتائج استثنائية",
    description: "نسخّر الذكاء الاصطناعي لعملك: من تحليل البيانات لاتخاذ قرارات أفضل، إلى صناعة محتوى مؤثر وحملات تسويقية ذكية، وصولاً لإنجاز المهام المعقدة بكفاءة.",
    solutions: [
      "أنظمة صناعة المحتوى الذكي.",
      "أدوات التسويق الذكي وتحليل الحملات.",
      "تحليل البيانات المتقدم والتنبؤ.",
      "المساعدة في إنجاز المهام المعقدة.",
    ],
    icon: <BrainCircuit className="w-12 h-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1620712943543-28278d6d5310?q=80&w=1974&auto=format&fit=crop",
    imageAlt: "Artificial intelligence brain",
  },
  {
    title: "تصميم الأنظمة والتكامل: اربط كل شيء في مكان واحد",
    description: "نصمم لك المركز الرئيسي لعملياتك الرقمية، ونربط جميع أنظمتك وتطبيقاتك في منصة واحدة متكاملة وسهلة الاستخدام.",
    solutions: [
      "ربط تطبيقاتك وأدواتك المختلفة (CRM, ERP, etc.).",
      "تصميم واجهات مخصصة سهلة الاستخدام.",
      "بناء لوحات تحكم تفاعلية (Dashboards).",
    ],
    icon: <Puzzle className="w-12 h-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Team working on integrated systems",
  },
  {
    title: "الاستشارات الاستراتيجية: نبدأ بالفهم، ننتهي بالنتائج",
    description: "نبدأ بفهم عمق أهدافك وتحدياتك لنقدم لك استراتيجية رقمية مخصصة تضمن تحقيق أفضل النتائج.",
    solutions: [
      "تحليل العمليات وتحديد فرص الأتمتة.",
      "تصميم خارطة طريق تقنية (Technology Roadmap).",
      "تقييم واختيار الأدوات التكنولوجية الأنسب.",
      "حساب العائد المتوقع على الاستثمار (ROI).",
    ],
    icon: <ClipboardList className="w-12 h-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Strategic planning session",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 px-[5%] text-center bg-card">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            حلولنا المتكاملة: من الأتمتة إلى الذكاء الاستراتيجي
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground">
            نقدم مجموعة شاملة من الخدمات المصممة لتبسيط عملياتك، تعزيز قدرات فريقك، ووضعك على مسار النمو المستدام.
          </p>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="py-20 px-[5%]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="bg-card rounded-lg shadow-lg overflow-hidden flex flex-col">
              <div className="relative h-60 w-full">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  layout="fill"
                  objectFit="cover"
                  className="w-full h-full"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold font-headline mb-4">{service.title}</h2>
                <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                <h3 className="text-xl font-bold mb-4">أهم الحلول:</h3>
                <ul className="space-y-3 list-disc list-inside pr-4 text-muted-foreground">
                  {service.solutions.map((solution, i) => (
                    <li key={i}>{solution}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Final Call to Action */}
      <section className="py-20 px-[5%] bg-secondary text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">هل أنت مستعد للخطوة التالية؟</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            احجز استشارة استراتيجية مجانية معنا اليوم ودعنا نكتشف كيف يمكننا مساعدتك في تحقيق أهدافك.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
            <Link href="/#contact">احجز استشارتك المجانية الآن</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
