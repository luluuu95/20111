import React from 'react';
import { COMPANY_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">{COMPANY_INFO.name}</h3>
          <p className="text-sm leading-relaxed mb-4">
            {COMPANY_INFO.description}
          </p>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#/" className="hover:text-blue-400 transition-colors">Home</a></li>
            <li><a href="#/about" className="hover:text-blue-400 transition-colors">About Us</a></li>
            <li><a href="#/team" className="hover:text-blue-400 transition-colors">Team</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Contact</h3>
          <address className="text-sm not-italic space-y-2">
            <p>123 Innovation Drive</p>
            <p>Tech City, TC 90210</p>
            <p className="pt-2">
              <a href={`mailto:${COMPANY_INFO.contactEmail}`} className="hover:text-blue-400 transition-colors">
                {COMPANY_INFO.contactEmail}
              </a>
            </p>
          </address>
        </div>
      </div>
    </footer>
  );
};