
import React from 'react';
import Header from './components/Header';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white font-cairo overflow-x-hidden">
      <Header />
      <main>
        <ServicesSection />
      </main>
      <ContactSection />
    </div>
  );
};

export default App;
