import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { TeamCard } from '../components/TeamCard';

export const Team: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Meet the Team</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            The talented individuals behind our success.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
        
        {/* Recruitment Banner */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Want to join us?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            We are always looking for talented developers, designers, and thinkers to join our growing team.
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors shadow-lg">
            View Open Positions
          </button>
        </div>
      </div>
    </div>
  );
};