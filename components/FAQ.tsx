
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'كيف يمكنني تفعيل بطاقة أمان إيفر؟', a: 'يمكنك تفعيل البطاقة فورياً عبر التطبيق بمجرد إتمام عملية الاشتراك، وستظهر بطاقتك الإلكترونية جاهزة للاستخدام.' },
    { q: 'ما هي نسبة الخصم التي سأحصل عليها؟', a: 'تصل الخصومات إلى 80% في بعض المراكز الطبية والمختبرات المعتمدة ضمن شبكتنا الواسعة.' },
    { q: 'هل يمكن استخدام البطاقة لجميع أفراد العائلة؟', a: 'نعم، نوفر باقات عائلية تتيح لك إضافة أفراد أسرتك للاستفادة من كافة مزايا الرعاية الطبية.' },
    { q: 'كيف يعمل برنامج الكاش باك؟', a: 'يتم استرداد مبالغ نقدية في محفظتك الإلكترونية عند كل استخدام للخدمات الطبية أو الشراء من المتجر.' },
  ];

  return (
    <section id="faq" className="py-24 bg-[#f8fcfc]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">الأسئلة المتكررة</h2>
          <p className="text-teal-600 font-bold">كل ما يهمك معرفته عن خدمات أمان إيفر</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`bg-white rounded-[2rem] overflow-hidden border transition-all duration-300 ${openIndex === idx ? 'border-[#006666] shadow-xl shadow-teal-900/5' : 'border-teal-50 shadow-sm'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-right"
              >
                <span className={`text-lg font-black ${openIndex === idx ? 'text-[#006666]' : 'text-gray-800'}`}>
                   {faq.q}
                </span>
                <div className={`shrink-0 transition-transform ${openIndex === idx ? 'rotate-180 text-[#006666]' : 'text-teal-300'}`}>
                  {openIndex === idx ? <Minus /> : <Plus />}
                </div>
              </button>
              
              <div className={`transition-all duration-500 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-8 pt-2">
                  <div className="h-px w-full bg-teal-50 mb-6"></div>
                  <p className="text-gray-500 font-bold leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 font-bold mb-6">هل لديك المزيد من الاستفسارات؟</p>
          <button className="px-12 py-4 bg-[#006666] text-white rounded-2xl font-black hover:bg-[#004d4d] transition-all shadow-lg shadow-teal-900/20">
            تواصل مع الدعم الفني
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
