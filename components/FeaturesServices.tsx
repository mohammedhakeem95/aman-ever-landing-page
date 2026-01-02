
import React, { useState } from 'react';
import { 
  ShieldCheck, Clock, FileCheck, Wallet, 
  Activity, Zap, ShoppingCart, Video, Search, X, Users, Globe
} from 'lucide-react';

const FeaturesServices: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const features = [
    { title: 'شمولية تامة', desc: 'متاحة لجميع فئات المجتمع (مواطنين، مقيمين، زوار) ولكافة الأعمار والحالات الصحية.', icon: Users },
    { title: 'تغطية واسعة', desc: 'تغطية جغرافية شاملة بلا حدود ائتمانية، ولا تتطلب أي موافقات مسبقة.', icon: Globe },
    { title: 'خدمات ذكية', desc: 'حجز مواعيد، استشارات عاجلة، وطلب الرعاية المنزلية بلمسة زر واحدة.', icon: Activity },
    { title: 'برنامج الولاء', desc: 'عالم من التوفير في المتجر الإلكتروني واسترداد نقدي فوري مع كل عملية.', icon: Wallet },
    { title: 'سهولة مطلقة', desc: 'إصدار فوري للبطاقة الإلكترونية في ثوانٍ، مع خدمة عملاء على مدار الساعة.', icon: Zap },
  ];

  const services = [
    { name: 'بطاقة أمان إيفر الذكية', desc: 'تشمل الكشوفات، المختبرات، البصريات، والعمليات الجراحية.', icon: FileCheck },
    { name: 'برنامج الولاء والمكافآت', desc: 'كاش باك عند شراء البطاقة وعند أول استخدام طبي للمشترك.', icon: Wallet },
    { name: 'الاستشارات المرئية', desc: 'اتصال صوتي ومرئي مع نُخبة من الأطباء دون انتظار أو مواعيد.', icon: Video },
    { name: 'الرعاية المنزلية', desc: 'خدمات تمريض وفحوصات مخبرية احترافية تصلك إلى باب منزلك.', icon: Activity },
    { name: 'عيادة أمان الرقمية', desc: 'استشارات عاجلة فورية 24/7 مع نخبة من أفضل الأطباء.', icon: ShieldCheck },
    { name: 'المتجر الصحي', desc: 'منتجات وخدمات متنوعة وعروض حصرية لعملاء أمان إيفر فقط.', icon: ShoppingCart },
  ];

  const filteredServices = services.filter(service => 
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    service.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#006666] font-black text-lg mb-2">لماذا نحن الأفضل؟</h2>
          <h3 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">المميزات التنافسية</h3>
          <div className="h-1.5 w-20 bg-[#006666] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-24">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center group p-6 rounded-3xl hover:bg-teal-50 transition-colors">
              <div className="mb-6 p-5 rounded-[2rem] bg-teal-50 text-[#006666] transition-all duration-300 group-hover:bg-[#006666] group-hover:text-white group-hover:scale-110 shadow-sm">
                <f.icon size={30} />
              </div>
              <h4 className="text-lg font-black text-gray-800 mb-3">{f.title}</h4>
              <p className="text-gray-500 font-bold text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#f2f8f8] rounded-[3.5rem] p-10 md:p-16 border border-teal-100/50">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">باقة خدماتنا</h2>
            <p className="text-gray-500 font-bold max-w-2xl mx-auto mb-10">حلول صحية مبتكرة صممت لضمان راحتك وسلامتك</p>

            <div className="max-w-xl mx-auto relative">
              <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
                <Search size={20} className="text-teal-600" />
              </div>
              <input 
                type="text" 
                placeholder="ابحث عن الخدمة المطلوبة..."
                className="w-full pr-14 pl-14 py-5 bg-white rounded-2xl shadow-sm border border-teal-100 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none font-bold text-gray-800 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="absolute inset-y-0 left-0 pl-6 flex items-center text-gray-400 hover:text-red-500">
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] border border-teal-50 hover:shadow-2xl hover:border-teal-200 transition-all group">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-teal-50 text-[#006666] group-hover:bg-[#006666] group-hover:text-white transition-all">
                    <s.icon size={26} />
                  </div>
                  <div>
                    <h5 className="text-xl font-black text-gray-800 mb-2">{s.name}</h5>
                    <p className="text-gray-500 font-bold text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesServices;
