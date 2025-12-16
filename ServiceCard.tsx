import React from 'react';
import { Service } from '../types';
import { Code2, Cloud, Cpu } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  // Helper to dynamically map string icon names to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code': return <Code2 className="h-8 w-8 text-blue-600" />;
      case 'cloud': return <Cloud className="h-8 w-8 text-indigo-600" />;
      case 'cpu': return <Cpu className="h-8 w-8 text-purple-600" />;
      default: return <Code2 className="h-8 w-8 text-gray-600" />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col items-start">
      <div className="p-3 bg-slate-50 rounded-lg mb-4">
        {getIcon(service.icon)}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
      <p className="text-slate-600 leading-relaxed">{service.description}</p>
    </div>
  );
};