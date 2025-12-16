import React from 'react';
import { SERVICES, COMPANY_INFO } from '../constants';
import { ServiceCard } from '../components/ServiceCard';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageRoute } from '../types';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div className="space-y-8 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Transforming Ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Digital Reality</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-lg">
                {COMPANY_INFO.description} We build scalable solutions for the modern web.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to={PageRoute.ABOUT} 
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-600/30"
                >
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link 
                  to={PageRoute.TEAM} 
                  className="inline-flex items-center justify-center px-8 py-3 border border-slate-600 text-base font-medium rounded-full text-slate-200 hover:bg-slate-800 transition-colors"
                >
                  Meet the Team
                </Link>
              </div>
            </div>

            {/* Video / Multimedia Element */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800 aspect-video group cursor-pointer">
              {/* Using a placeholder video poster */}
              <img 
                src="https://picsum.photos/id/180/800/450" 
                alt="Office work environment" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform duration-300">
                  <Play className="h-6 w-6 text-white ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10">
                 <p className="text-xs text-white font-medium">Watch: How we innovate at TechNova</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">What We Do</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Expertise
            </p>
            <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
              Comprehensive technology solutions designed to scale your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Ready to start your project?</h2>
            <p className="text-slate-600 mb-8">Let's discuss how TechNova can help you achieve your goals.</p>
            <button 
              onClick={() => document.querySelector('button[aria-label="Toggle chat"]')?.parentElement?.click()}
              className="px-8 py-3 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-colors shadow-lg"
            >
              Chat with AI Support
            </button>
        </div>
      </section>
    </div>
  );
};