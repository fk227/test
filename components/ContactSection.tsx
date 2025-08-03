
import React from 'react';
import { MailIcon } from './icons/MailIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { LocationIcon } from './icons/LocationIcon';

const ContactSection: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-950 border-t border-gray-800 py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-cyan-400 mb-2">تواصل معنا</h2>
        <p className="text-lg text-gray-300 mb-10">جاهزون لنقل علامتك التجارية إلى المستوى التالي.</p>
        
        <div className="text-lg text-gray-300 mb-12 font-bold">
           بإدارة المهندس/ علي رزق علي
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 text-lg">
          <a href="mailto:bastia2025@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
            <MailIcon className="w-6 h-6"/>
            <span>bastia2025@gmail.com</span>
          </a>
          <a href="tel:01060542834" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors duration-300">
            <PhoneIcon className="w-6 h-6"/>
            <span dir="ltr">01060542834</span>
          </a>
          <div className="flex items-center gap-3 text-gray-300">
            <LocationIcon className="w-6 h-6"/>
            <span>مصر، الدقهلية، منية النصر</span>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-800 pt-8">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} Bestia. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
