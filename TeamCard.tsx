import React from 'react';
import { TeamMember } from '../types';

interface TeamCardProps {
  member: TeamMember;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-slate-200 relative h-64">
        <img
          src={member.imageUrl}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
        <p className="text-blue-600 font-medium text-sm mb-3">{member.role}</p>
        <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
      </div>
    </div>
  );
};