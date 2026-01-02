
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '#' },
    { name: 'من نحن', href: '#about' },
    { name: 'المميزات', href: '#features' },
    { name: 'الشبكة الطبية', href: '#network' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section with New Official Image */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full shadow-md transition-transform group-hover:scale-105">
              <img 
                src="https://raw.githubusercontent.com/AmanEver/assets/main/logo.png" 
                alt="Aman Ever Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = "https://ui-avatars.com/api/?name=Aman+Ever&background=006666&color=fff&rounded=true";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-[#006666] tracking-tighter leading-none">أمان إيفر</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Aman Ever</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-[#006666] font-black transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Auth Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2.5 rounded-full border border-[#006666] text-[#006666] font-black text-sm hover:bg-teal-50 transition-all">
              تسجيل دخول
            </button>
            <button className="px-8 py-2.5 rounded-full bg-[#006666] text-white font-black text-sm hover:bg-[#004d4d] transition-all shadow-lg shadow-teal-100">
              اشترك الآن
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-gray-600 bg-gray-50 rounded-xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-8 pt-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-gray-700 hover:text-[#006666] font-black py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
              <button className="w-full py-4 rounded-2xl border border-[#006666] text-[#006666] font-black shadow-sm">
                تسجيل دخول
              </button>
              <button className="w-full py-4 rounded-2xl bg-[#006666] text-white font-black shadow-xl">
                اشترك الآن
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
