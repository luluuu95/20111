import React from 'react';
import { Target, Eye, History } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">About Us</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            Get to know the story behind {COMPANY_INFO.name} and what drives us forward.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          
          {/* Mission */}
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-blue-100 w-24 h-24 rounded-full opacity-50 blur-xl"></div>
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="bg-blue-600 p-3 rounded-lg text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            </div>
            <p className="text-slate-700 leading-relaxed relative z-10">
              To empower businesses by delivering innovative, reliable, and scalable technology solutions that solve real-world problems. We strive to bridge the gap between complex technology and user-friendly experiences.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-indigo-100 w-24 h-24 rounded-full opacity-50 blur-xl"></div>
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="bg-indigo-600 p-3 rounded-lg text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
            </div>
            <p className="text-slate-700 leading-relaxed relative z-10">
              To be the global leader in digital transformation, recognized for our commitment to quality, integrity, and fostering a culture of continuous learning and technological advancement.
            </p>
          </div>
        </div>

        {/* Company Background Section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://picsum.photos/id/60/800/600" 
                alt="Team collaboration" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3">
              <History className="h-6 w-6 text-slate-400" />
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Our History</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">A Journey of Innovation</h2>
            <div className="prose prose-slate text-slate-600">
              <p>
                Founded in {COMPANY_INFO.yearEstablished}, {COMPANY_INFO.name} started as a small group of passionate developers in a shared co-working space. We saw a need for a consultancy that didn't just write code, but truly understood business goals.
              </p>
              <p>
                Over the years, we have grown from a boutique agency into a full-service IT solutions provider. Our team has expanded to include experts in Cloud Computing, Artificial Intelligence, and UX Design, but our core philosophy remains the same: <strong>Technology should serve people.</strong>
              </p>
              <p>
                Today, we partner with startups and Fortune 500 companies alike, helping them navigate the ever-evolving digital landscape with confidence and agility.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};