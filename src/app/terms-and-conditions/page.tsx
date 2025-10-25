
import * as React from 'react';
import Link from 'next/link';

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white text-gray-800" dir="rtl">
      <main className="px-[5%] py-20" style={{ paddingTop: '150px', paddingBottom: '80px' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">شروط الاستخدام</h1>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>مرحبًا بك في موقع مسار فلو. باستخدامك لهذا الموقع أو أي من خدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يُرجى قراءتها بعناية قبل استخدام الموقع.</p>
            
            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">1. قبول الشروط</h2>
            <p>من خلال الوصول إلى الموقع أو استخدامه، فإنك تقر بأنك قرأت هذه الشروط وفهمتها وتوافق على الالتزام بها. إذا كنت لا توافق على هذه الشروط، يُرجى عدم استخدام الموقع.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">2. استخدام الموقع</h2>
            <ol className="list-decimal list-inside space-y-2 pr-4">
              <li>يجب ألا تستخدم الموقع لأي غرض غير قانوني أو غير مصرح به.</li>
              <li>يمنع إرسال أي محتوى يحتوي على فيروسات أو تعليمات برمجية ضارة.</li>
              <li>يمنع استخدام الموقع لانتحال شخصية أو للتلاعب بالخدمات أو زوار الموقع.</li>
            </ol>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">3. الملكية الفكرية</h2>
            <p>جميع الحقوق محفوظة لـ مسار فلو. يشمل ذلك:</p>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li>المحتوى، التصميم، النصوص، الشعارات، الرسومات، البرمجيات، وأي مواد أخرى.</li>
              <li>لا يُسمح بإعادة إنتاج أو توزيع أي جزء من الموقع دون إذن كتابي مسبق.</li>
            </ul>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">4. الخدمات الرقمية</h2>
            <p>بعض خدماتنا قد تتطلب تسجيل دخول أو اشتراك مدفوع. عند استخدامك أي من هذه الخدمات، فأنت توافق على شروط الاستخدام الخاصة بها، والتي قد يتم توضيحها بشكل منفصل.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">5. المحتوى المُنشأ بواسطة المستخدم</h2>
            <p>إذا قمت بإرسال أو تحميل أي محتوى على الموقع (مثل تعليقات أو نماذج تواصل)، فإنك تمنحنا حقًا غير حصري لاستخدامه أو نشره ضمن أنشطتنا التسويقية أو التشغيلية، ما لم تطلب خلاف ذلك.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">6. حدود المسؤولية</h2>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li>نحن نبذل جهدًا كبيرًا لضمان دقة المعلومات، ولكن لا نضمن أن الموقع أو الخدمات خالية من الأخطاء أو الانقطاعات.</li>
              <li>مسار فلو غير مسؤولة عن أي خسائر ناتجة عن استخدام الموقع أو الاعتماد على محتواه.</li>
            </ul>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">7. الروابط الخارجية</h2>
            <p>قد يحتوي الموقع على روابط لمواقع خارجية. نحن غير مسؤولين عن محتوى أو سياسات الخصوصية لتلك المواقع.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">8. التعديلات على الشروط</h2>
            <p>نحتفظ بالحق في تعديل شروط الاستخدام في أي وقت. سيتم نشر التحديثات على هذه الصفحة مع تاريخ آخر تعديل. استمرارك في استخدام الموقع بعد التعديلات يُعد موافقة على الشروط الجديدة.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">9. القانون الواجب التطبيق</h2>
            <p>تخضع هذه الشروط وتُفسر وفقًا للقوانين المعمول بها في الجمهورية التركية.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">10. التواصل معنا</h2>
            <p>للاستفسارات حول شروط الاستخدام، يُرجى التواصل عبر:</p>
            <p><strong>البريد الإلكتروني:</strong> info@masarflow.com</p>
            <p>أو من خلال <Link href="/#contact" className="text-primary hover:underline">صفحة اتصل بنا</Link></p>
          </div>
        </div>
      </main>
    </div>
  );
}
