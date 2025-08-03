
import React from 'react';
import { mainServices, subServices, Service } from '../constants';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
    <p className="text-cyan-400 font-semibold text-lg mb-4">"{service.tagline}"</p>
    <p className="text-gray-300 leading-relaxed flex-grow">{service.description}</p>
  </div>
);

const SubServiceCard: React.FC<{ service: { title: string; description: string } }> = ({ service }) => (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700/80 text-center transition-all duration-300 hover:bg-gray-700/60">
        <h4 className="text-xl font-bold text-white">{service.title}</h4>
        <p className="text-gray-400 mt-1">{service.description}</p>
    </div>
);


const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white">خدماتنا تصنع الفارق</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من الحلول التسويقية المصممة خصيصًا لنمو علامتك التجارية في العالم الرقمي.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>

        <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white">والمزيد من الحلول المتخصصة</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {subServices.map((service, index) => (
                <SubServiceCard key={index} service={service} />
            ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
