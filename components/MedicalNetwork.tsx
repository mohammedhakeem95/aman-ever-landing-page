
import React, { useState } from 'react';
import { Hospital, Stethoscope, Pill, Dumbbell, Apple, Heart } from 'lucide-react';

const MedicalNetwork: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'medical' | 'health'>('medical');

  const medical = [
    { title: 'مستشفيات كبرى', icon: Hospital, desc: 'شراكات استراتيجية مع أرقى وأكبر المستشفيات في المملكة' },
    { title: 'مجمعات تخصصية', icon: Stethoscope, desc: 'عيادات ومراكز طبية متكاملة في كافة أحياء ومدن المملكة' },
    { title: 'صيدليات معتمدة', icon: Pill, desc: 'شبكة واسعة من كبرى الصيدليات لتأمين كافة احتياجاتكم الدوائية' },
  ];

  const health = [
    { title: 'أندية رياضية', icon: Dumbbell, desc: 'خصومات حصرية على اشتراكات مراكز اللياقة والأندية الرياضية' },
    { title: 'مراكز تغذية', icon: Apple, desc: 'استشارات غذائية وبرامج حمية متخصصة تحت إشراف خبراء' },
    { title: 'مراكز استجمام', icon: Heart, desc: 'خدمات السبا والرفاهية لتعزيز الصحة النفسية والجسدية' },
  ];

  return (
    <section id="network" className="py-24 bg-[#f8fcfc]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-[#003d3d] mb-6">شبكة أمان الواسعة</h2>
          
          <div className="inline-flex bg-white p-2 rounded-[1.5rem] shadow-md border border-teal-100 mb-12">
            <button 
              onClick={() => setActiveTab('medical')}
              className={`px-10 py-3 rounded-xl font-black transition-all ${activeTab === 'medical' ? 'bg-[#006666] text-white' : 'text-gray-400 hover:text-teal-600'}`}
            >
              الشبكة الطبية
            </button>
            <button 
              onClick={() => setActiveTab('health')}
              className={`px-10 py-3 rounded-xl font-black transition-all ${activeTab === 'health' ? 'bg-[#006666] text-white' : 'text-gray-400 hover:text-teal-600'}`}
            >
              الشبكة الصحية
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {(activeTab === 'medical' ? medical : health).map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-teal-50 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-teal-50 text-[#006666] rounded-full flex items-center justify-center mb-8 border border-teal-100 shadow-inner">
                <item.icon size={44} />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-4">{item.title}</h3>
              <p className="text-gray-500 font-bold leading-relaxed px-4">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MedicalNetwork;
