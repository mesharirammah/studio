
import * as React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-gray-800" dir="rtl">
      <main className="px-[5%] py-20" style={{ paddingTop: '150px', paddingBottom: '80px' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">سياسة الخصوصية</h1>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>في مسار فلو، نولي أهمية كبيرة لحماية خصوصية مستخدمينا وزوار موقعنا. توضح سياسة الخصوصية هذه كيف نجمع المعلومات ونستخدمها ونحميها عند استخدامك لموقعنا وخدماتنا الرقمية.</p>
            
            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">1. المعلومات التي نقوم بجمعها</h2>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li><strong>معلومات الاتصال:</strong> مثل الاسم، البريد الإلكتروني، رقم الهاتف، عند تعبئة النماذج أو التواصل معنا.</li>
              <li><strong>البيانات التقنية:</strong> مثل عنوان IP، نوع الجهاز، نظام التشغيل، الصفحات التي تزورها، ومدة التصفح.</li>
              <li><strong>المراسلات:</strong> أي محتوى ترسله لنا عبر البريد الإلكتروني أو نموذج الاتصال.</li>
              <li><strong>معلومات الاستخدام:</strong> حول كيفية استخدامك لخدماتنا، وذلك بهدف تحسين تجربة المستخدم.</li>
            </ul>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">2. كيف نستخدم المعلومات</h2>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li>تحسين موقعنا وخدماتنا.</li>
              <li>الرد على استفساراتك وتقديم الدعم الفني.</li>
              <li>إرسال تحديثات أو عروض ذات صلة (فقط إذا وافقت).</li>
              <li>تحليل البيانات لفهم سلوك الزوار وتحسين الأداء.</li>
              <li>ضمان الأمان والامتثال للأنظمة والقوانين.</li>
            </ul>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">3. مشاركة المعلومات</h2>
            <p>نحن لا نبيع أو نؤجر بياناتك الشخصية لأي طرف ثالث. قد نشارك بعض المعلومات مع شركائنا أو مزودي الخدمة (مثل خدمات التحليلات أو البريد الإلكتروني) ولكن فقط بما يتوافق مع هذه السياسة.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">4. ملفات تعريف الارتباط (Cookies)</h2>
            <p>نستخدم "الكوكيز" لتحسين تجربة التصفح، وتوفير محتوى مخصص، وتحليل أداء الموقع. يمكنك التحكم في إعدادات الكوكيز من خلال متصفحك.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">5. الأمان</h2>
            <p>نستخدم أحدث بروتوكولات الحماية والتشفير لضمان أمان بياناتك. ومع ذلك، لا يمكن ضمان أمان البيانات بنسبة 100% عبر الإنترنت.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">6. حقوقك</h2>
            <ul className="list-disc list-inside space-y-2 pr-4">
              <li>يمكنك طلب الاطلاع على بياناتك الشخصية أو تعديلها أو حذفها.</li>
              <li>يمكنك الانسحاب من أي مراسلات تسويقية في أي وقت.</li>
            </ul>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">7. التغييرات على السياسة</h2>
            <p>قد نقوم بتحديث هذه السياسة من وقت لآخر. سيتم نشر أي تغييرات هنا مع تاريخ التحديث. ننصحك بمراجعتها دورياً.</p>

            <h2 className="text-3xl font-bold pt-6 pb-2 border-b">8. التواصل معنا</h2>
            <p>إذا كان لديك أي أسئلة أو استفسارات بخصوص سياسة الخصوصية، يرجى التواصل معنا عبر:</p>
            <p><strong>البريد الإلكتروني:</strong> support@masarflow.com</p>
            <p>أو من خلال <a href="/#contact" className="text-primary hover:underline">صفحة اتصل بنا</a></p>
          </div>
        </div>
      </main>
    </div>
  );
}
