
import React from 'react';
import { 
  MapPin, Phone, Mail, 
  Facebook, Instagram, FileText
} from 'lucide-react';

// Brand-accurate custom icons with high fidelity paths
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
  </svg>
);

const SnapchatIcon = ({ size = 22 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M12 2.75c-3.17 0-5.75 2.58-5.75 5.75 0 .54.08 1.06.22 1.55-.74.34-1.22 1.05-1.22 1.85 0 1.1.9 2 2 2 .16 0 .32-.02.47-.06.4.74 1.17 1.3 2.1 1.55-.1.35-.17.71-.17 1.09 0 2.07 1.68 3.75 3.75 3.75s3.75-1.68 3.75-3.75c0-.38-.07-.74-.17-1.09.93-.25 1.7-.81 2.1-1.55.15.04.31.06.47.06 1.1 0 2-.9 2-2 0-.8-.48-1.51-1.22-1.85.14-.49.22-1.01.22-1.55 0-3.17-2.58-5.75-5.75-5.75z" />
  </svg>
);

const Footer: React.FC = () => {
  const socialLinks = [
    { Icon: Facebook, href: 'https://facebook.com/amanever', label: 'Facebook', tooltip: 'زوروا صفحتنا على فيسبوك' },
    { Icon: Instagram, href: 'https://instagram.com/amanever', label: 'Instagram', tooltip: 'شاهدونا على إنستقرام' },
    { Icon: SnapchatIcon, href: 'https://snapchat.com/add/amanever', label: 'Snapchat', tooltip: 'تابعونا على سناب شات' },
    { Icon: TikTokIcon, href: 'https://tiktok.com/@amanever', label: 'TikTok', tooltip: 'اكتشفونا على تيك توك' },
    { Icon: XIcon, href: 'https://x.com/amanever', label: 'X', tooltip: 'تواصلوا معنا على إكس' },
  ];

  const quickLinks = [
    { name: 'من نحن؟', href: '#about' },
    { name: 'المميزات التنافسية', href: '#features' },
    { name: 'الشبكة الطبية', href: '#network' },
    { name: 'الأسئلة المتكررة', href: '#faq' },
    { name: 'سياسة الخصوصية', href: '#privacy' },
  ];

  return (
    <footer id="contact" className="relative bg-white pt-24 pb-12 border-t border-gray-100 overflow-hidden">
      {/* Subtle Medical Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none grayscale contrast-125"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1628595351029-c2bf17511435?auto=format&fit=crop&q=80&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand & Socials */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 overflow-hidden rounded-full shadow-lg border-2 border-teal-50">
                <img 
                  src="https://raw.githubusercontent.com/AmanEver/assets/main/logo.png" 
                  alt="Aman Ever" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=AE&background=006666&color=fff&rounded=true";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-[#006666] tracking-tighter leading-none">أمان إيفر</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Aman Ever</span>
              </div>
            </div>
            <p className="text-gray-500 font-bold leading-relaxed">
              شريككم الموثوق في الرعاية الصحية. نوفر لك ولعائلتك أفضل الخدمات الطبية بلمسة واحدة عبر تطبيقنا المبتكر.
            </p>
            <div className="flex items-center gap-3 text-blue-600 font-black text-sm bg-blue-50 px-4 py-2 rounded-xl w-fit border border-blue-100">
              <FileText size={18} />
              <span>سجل تجاري: 7038166471</span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ Icon, href, label, tooltip }, i) => (
                <div key={i} className="group relative">
                  {/* Tooltip */}
                  <span className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-black rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 whitespace-nowrap pointer-events-none z-50 shadow-xl">
                    {tooltip}
                    <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></span>
                  </span>
                  
                  <a 
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-[#006666] hover:text-white transition-all shadow-sm hover:shadow-lg hover:-translate-y-1"
                  >
                    <Icon size={label === 'X' ? 16 : 22} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xl font-black text-gray-800 mb-8">روابط سريعة</h4>
            <ul className="space-y-5 font-bold text-gray-500">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-blue-600 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-blue-200 rounded-full group-hover:bg-blue-600 transition-colors"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-black text-gray-800 mb-8">تواصل معنا</h4>
            <ul className="space-y-6 font-bold text-gray-500">
              <li className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shadow-sm"><MapPin size={20} /></div>
                <span>جدة، البغدادية الشرقية – مبنى البغدادية بلازا</span>
              </li>
              <li className="flex items-center gap-4">
                <a href="tel:9000200" className="flex items-center gap-4 group w-full">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all"><Phone size={20} /></div>
                  <div className="flex flex-col">
                     <span className="text-xs text-gray-400">رقم خدمة العملاء</span>
                     <span dir="ltr" className="text-lg group-hover:text-blue-600 transition-colors">9000200</span>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <a href="mailto:info@amanever.com" className="flex items-center gap-4 group w-full">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all"><Mail size={20} /></div>
                  <span className="group-hover:text-blue-600 transition-colors">info@amanever.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Download */}
          <div>
            <h4 className="text-xl font-black text-gray-800 mb-8">حمل التطبيق</h4>
            <div className="space-y-4">
              <a 
                href="#" 
                className="bg-gray-900 text-white px-6 py-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-black transition-all shadow-xl"
              >
                <div className="text-3xl"></div>
                <div>
                  <div className="text-[10px] uppercase opacity-50 font-bold">App Store</div>
                  <div className="font-black text-base">تحميل للايفون</div>
                </div>
              </a>
              <a 
                href="#" 
                className="bg-gray-900 text-white px-6 py-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-black transition-all shadow-xl"
              >
                <div className="text-3xl">▶</div>
                <div>
                  <div className="text-[10px] uppercase opacity-50 font-bold">Google Play</div>
                  <div className="font-black text-base">تحميل للاندرويد</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-right">
          <p className="text-gray-400 font-bold text-sm">© {new Date().getFullYear()} شركة أمان إيفر والرعاية الشاملة للخدمات الطبية. جميع الحقوق محفوظة.</p>
          <div className="flex gap-8 text-sm text-gray-400 font-bold">
            <a href="#" className="hover:text-blue-600 transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-blue-600 transition-colors">سياسة البيانات</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
