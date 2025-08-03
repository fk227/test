
import React, { useState, useEffect } from 'react';
import { CheckIcon } from './icons/CheckIcon';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-gray-300 hover:text-white transition-colors duration-300 text-lg">
    {children}
  </a>
);

const ActionButton: React.FC<{ children: React.ReactNode; primary?: boolean }> = ({ children, primary = false }) => (
  <button
    className={`rounded-md px-4 py-2 text-sm md:text-base font-bold transition-all duration-300 transform hover:scale-105 ${
      primary ? 'bg-cyan-500 hover:bg-cyan-400 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
    }`}
  >
    {children}
  </button>
);


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroHeadline = "نقودك نحو القمة الرقمية.";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="relative min-h-screen flex flex-col items-center bg-gray-900 overflow-hidden" id="home">
      <div className="absolute inset-0 bg-grid-gray-700/[0.2]"></div>
       <div 
        className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900/30 to-cyan-900/30 animate-background-pan" 
        style={{ backgroundSize: '200% auto' }}
      ></div>
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"></div>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 shadow-lg backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-3xl font-black text-white tracking-wider">Bestia</a>
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <NavLink href="#services">خدماتنا</NavLink>
            <NavLink href="#contact">تواصل معنا</NavLink>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-lg">أعمالنا</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-lg">استشارات</a>
          </div>
          <div className="hidden md:flex items-center space-x-4 space-x-reverse">
            <ActionButton>اطلب استشارة مجانية</ActionButton>
            <ActionButton primary>ابدأ حملتك الآن</ActionButton>
          </div>
          <div className="md:hidden">
             <ActionButton primary>ابدأ</ActionButton>
          </div>
        </div>
      </nav>

      <div className="relative z-10 flex flex-col justify-center items-center text-center flex-grow px-4 pt-24">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6">
          {heroHeadline.split(' ').map((word, index) => (
             <span key={index} className="inline-block fade-in-up" style={{ animationDelay: `${index * 150}ms`}}>{word}&nbsp;</span>
          ))}
        </h1>
        <p className="max-w-4xl text-lg md:text-xl text-gray-300 leading-relaxed mb-10 fade-in-up" style={{ animationDelay: '600ms' }}>
          لأنك تستحق التميّز، نصنع لك حضورًا إلكترونيًا لا يُنسى. في Bestia، ندمج بين القوة، الذكاء، والإبداع لنحوّل فكرتك إلى علامة تجارية يُحسب لها ألف حساب.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 md:space-x-reverse mb-12 fade-in-up" style={{ animationDelay: '800ms' }}>
           <ActionButton primary>ابدأ حملتك الآن</ActionButton>
           <ActionButton>اطلب استشارة مجانية</ActionButton>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-6 text-gray-300 fade-in-up" style={{ animationDelay: '1000ms' }}>
          <div className="flex items-center space-x-3 space-x-reverse">
            <CheckIcon className="text-cyan-400" />
            <span>نحن لا نبيع خدمات… نحن نصنع تأثيرًا.</span>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <CheckIcon className="text-cyan-400" />
            <span>حملاتنا تُرى، وتُسمع، وتُحدث فرقًا.</span>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <CheckIcon className="text-cyan-400" />
            <span>من التحليل… إلى التنفيذ… إلى النجاح.</span>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <CheckIcon className="text-cyan-400" />
            <span>نحن الندّ لمن لا يُهزم.</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
