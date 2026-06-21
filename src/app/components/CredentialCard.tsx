import React from 'react';
import { Award } from 'lucide-react';
import { getIcon, getCategoryStyle, getStatusStyle } from './iconMap';
import type { Certificate } from '../data/portfolio';

interface CredentialCardProps {
  cert: Certificate;
  onClick: () => void;
}

export const CredentialCard: React.FC<CredentialCardProps> = ({ cert, onClick }) => {
  const statusStyle = getStatusStyle(cert.status);
  const CategoryIcon = getIcon(cert.iconKey);

  return (
    <div
      className="group bg-white border border-slate-200/60 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View certificate: ${cert.title}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
    >
      {/* Thumbnail Placeholder */}
      <div className="aspect-[4/3] relative bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100">
        {cert.imageUrl ? (
          <img
            src={cert.imageUrl}
            alt={cert.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Replace broken image with placeholder
              const target = e.currentTarget;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        <div className={`absolute inset-0 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 flex flex-col items-center justify-center ${cert.imageUrl ? 'hidden' : ''}`}>
          <div className="w-16 h-16 rounded-2xl bg-white/80 border border-slate-200/60 flex items-center justify-center mb-3 shadow-sm">
            <CategoryIcon className="w-8 h-8 text-slate-400" />
          </div>
          <div className="w-1/3 h-1.5 bg-slate-200 rounded-full mb-2" />
          <div className="w-1/4 h-1.5 bg-slate-200 rounded-full" />
        </div>

        {/* Hover UI */}
        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <span className="bg-white text-slate-900 px-6 py-2.5 rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
            View Certificate
          </span>
        </div>
      </div>

      {/* Certificate Details */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3 gap-4">
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium border shrink-0 ${getCategoryStyle(cert.category)}`}>
            {cert.category}
          </span>
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${statusStyle.bg} ${statusStyle.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
            {cert.status}
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight line-clamp-2">
          {cert.title}
        </h3>

        <p className="text-slate-500 text-sm font-medium mb-6">
          {cert.issuer}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-400">
          <span>{cert.date}</span>
          {cert.credentialId ? (
            <span className="font-mono bg-slate-50 px-2 py-1 rounded text-slate-500 border border-slate-200/60">
              {cert.credentialId}
            </span>
          ) : (
            <span className="text-slate-400 italic">Credential pending</span>
          )}
        </div>
      </div>
    </div>
  );
};
