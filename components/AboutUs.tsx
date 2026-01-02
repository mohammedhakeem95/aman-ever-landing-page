
import React from 'react';
import { Target, Eye, Users } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-teal-50/30">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" 
                alt="Aman Ever Team" 
                className="w-full h-[600px] object-cover"
                onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000"}
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-teal-600 rounded-full blur-[120px] opacity-10 -z-10"></div>
            
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-[2.5rem] shadow-2xl z-20 hidden md:block border border-teal-50">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-teal-50 text-[#006666] rounded-xl">
                  <Users size={24} />
                </div>
                <h4 className="font-black text-xl text-gray-800">هويتنا</h4>
              </div>
              <p className="text-gray-500 font-bold max-w-[200px] text-sm leading-relaxed">
                نحن الرواد في دمج التقنية بالرعاية الصحية لتسهيل وصولك لأفضل الخدمات.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-[#006666] font-black text-lg mb-2">من نحن؟</h2>
              <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">شريككم في رحلة الرعاية</h3>
              <p className="text-gray-600 font-bold text-lg leading-relaxed">
                في أمان إيفر، نؤمن أن الصحة هي أغلى ما يملك الإنسان، لذا سخرنا كافة إمكانياتنا التقنية والبشرية لبناء جسر متين بين العميل وأفضل مقدمي الخدمات الطبية في المملكة.
              </p>
            </div>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="shrink-0 w-16 h-16 bg-teal-50 text-[#006666] rounded-2xl flex items-center justify-center border border-teal-100">
                  <Eye size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-800 mb-2">رؤيتنا</h4>
                  <p className="text-gray-500 font-bold leading-relaxed">
                    أن نصبح المنصة الرائدة والأولى في تقديم الحلول الصحية الرقمية المبتكرة التي ترتقي بجودة الحياة وتضمن السعادة للمجتمع.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="shrink-0 w-16 h-16 bg-teal-50 text-[#006666] rounded-2xl flex items-center justify-center border border-teal-100">
                  <Target size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-800 mb-2">رسالتنا</h4>
                  <p className="text-gray-500 font-bold leading-relaxed">
                    تمكين الأفراد من الوصول إلى رعاية طبية عالية الجودة بكل سهولة ويسر، مع ضمان القيمة المضافة من خلال برامج الولاء والمزايا الحصرية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
