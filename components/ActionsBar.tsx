
import React from 'react';
import { Calendar, CreditCard, Home } from 'lucide-react';

const ActionsBar: React.FC = () => {
  const actions = [
    { 
      title: 'حجز موعد', 
      icon: Calendar, 
      color: 'bg-[#006666]', 
      description: 'احجز موعدك مع الطبيب بسهولة',
      hoverBorder: 'hover:border-teal-200'
    },
    { 
      title: 'البطاقة الإلكترونية', 
      icon: CreditCard, 
      color: 'bg-[#004d4d]', 
      description: 'بطاقتك الصحية دائماً معك',
      hoverBorder: 'hover:border-teal-300'
    },
    { 
      title: 'رعاية منزلية', 
      icon: Home, 
      color: 'bg-[#003d3d]', 
      description: 'خدماتنا الطبية تصلك للمنزل',
      hoverBorder: 'hover:border-teal-400'
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {actions.map((action, idx) => (
        <div 
          key={idx} 
          className={`
            relative overflow-hidden bg-white p-6 rounded-[2rem] shadow-xl flex items-center gap-6 
            group transition-all duration-500 ease-out cursor-pointer 
            border border-teal-50 ${action.hoverBorder}
            hover:-translate-y-2 hover:shadow-teal-100
          `}
        >
          <div className={`
            relative z-10 ${action.color} p-4 rounded-2xl text-white shadow-lg 
            transition-all duration-500 group-hover:scale-110 group-hover:rotate-3
          `}>
            <action.icon size={28} strokeWidth={2.5} />
          </div>

          <div className="relative z-10 flex-1">
            <h3 className="text-xl font-black text-gray-800 mb-1 group-hover:text-[#006666] transition-colors">
              {action.title}
            </h3>
            <p className="text-sm text-gray-500 font-bold leading-tight">
              {action.description}
            </p>
          </div>

          <div className="relative z-10 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 transition-all duration-500 text-[#006666]">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="rtl-flip">
               <path d="m9 18 6-6-6-6"/>
             </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActionsBar;
