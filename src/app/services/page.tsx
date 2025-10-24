import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "تصميم وتطوير المواقع",
    description: "نصمم مواقع ويب حديثة وسريعة الاستجابة تعكس هوية علامتك التجارية.",
    features: ["تصميم مخصص", "تجربة مستخدم ممتازة", "متوافق مع الجوال", "لوحة تحكم سهلة"],
  },
  {
    title: "تطوير تطبيقات الجوال",
    description: "نطور تطبيقات جوال أصلية (Native) وهجينة (Hybrid) لأنظمة iOS و Android.",
    features: ["أداء عالي", "واجهات مستخدم جذابة", "تكامل مع الخدمات السحابية", "دعم فني مستمر"],
  },
  {
    title: "التسويق الرقمي",
    description: "نساعدك في الوصول إلى جمهورك المستهدف وزيادة مبيعاتك عبر استراتيجيات تسويق فعالة.",
    features: ["تحسين محركات البحث (SEO)", "إدارة حملات إعلانية", "التسويق عبر المحتوى", "تحليل البيانات"],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="pt-32 pb-20 px-[5%]">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">خدماتنا</h1>
          <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات التي تلبي احتياجاتك الرقمية، من التصميم والتطوير إلى التسويق الرقمي.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col bg-card">
              <CardHeader>
                <CardTitle className="font-headline">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
