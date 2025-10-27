import { Button } from "@/components/ui/button";
import { Bot, BrainCircuit, Puzzle, ClipboardList } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'خدماتنا - حلول الأتمتة والذكاء الاصطناعي',
  description: 'اكتشف خدمات مسار فلو المتكاملة: الأتمتة الذكية، الذكاء الاصطناعي التطبيقي، تصميم الأنظمة والتكامل، والاستشارات الاستراتيجية لتحويل عملياتك وزيادة كفاءة أعمالك.',
  keywords: ['خدمات أتمتة', 'حلول ذكاء اصطناعي', 'روبوتات محادثة', 'تكامل الأنظمة', 'استشارات تقنية', 'تحليل البيانات'],
  openGraph: {
    title: 'خدمات مسار فلو - حلول الأتمتة والذكاء الاصطناعي',
    description: 'اكتشف خدماتنا المتكاملة في الأتمتة الذكية والذكاء الاصطناعي لتحويل عملياتك وزيادة كفاءة أعمالك.',
    url: 'https://www.masarflow.com/services',
  },
};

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
    image: "/images/services/automation.png",
    imageAlt: "خدمات الأتمتة الذكية - مسار فلو",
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
    image: "/images/services/ai.png",
    imageAlt: "خدمات الذكاء الاصطناعي التطبيقي - مسار فلو",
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
    image: "/images/services/integration.png",
    imageAlt: "خدمات تصميم الأنظمة والتكامل - مسار فلو",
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
    image: "/images/services/strategy.png",
    imageAlt: "خدمات الاستشارات الاستراتيجية - مسار فلو",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground" dir="rtl">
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
