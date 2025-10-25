
import { Button } from "@/components/ui/button";
import { Bot, BrainCircuit, Puzzle, ClipboardList } from 'lucide-react';
import Link from "next/link";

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
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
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

      {/* Service Detail Sections */}
      <section className="py-20 px-[5%]">
        <div className="max-w-5xl mx-auto space-y-16">
          {services.map((service, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1 flex justify-center md:justify-start">
                <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                  {service.icon}
                </div>
              </div>
              <div className="md:col-span-2">
                <h2 className="text-3xl font-bold font-headline mb-4">{service.title}</h2>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <h3 className="text-xl font-bold mb-4">أهم الحلول:</h3>
                <ul className="space-y-3 list-disc list-inside pr-4">
                  {service.solutions.map((solution, i) => (
                    <li key={i} className="text-muted-foreground">{solution}</li>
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
