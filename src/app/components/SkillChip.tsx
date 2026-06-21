import React, { useState } from 'react';
import { getIcon } from './iconMap';
import type { SkillItem } from '../data/portfolio';

interface SkillChipProps {
  skill: SkillItem;
}

export const SkillChip: React.FC<SkillChipProps> = ({ skill }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const IconComponent = getIcon(skill.iconKey);

  return (
    <div className="relative">
      <span
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 shadow-sm hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-default"
        onMouseEnter={() => skill.description && setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <IconComponent className="w-4 h-4 text-slate-500 shrink-0" />
        {skill.name}
      </span>

      {/* Tooltip for skills with descriptions (Python, MATLAB) */}
      {skill.description && showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg whitespace-nowrap max-w-[240px] text-center z-20 shadow-lg pointer-events-none">
          <span className="whitespace-normal">{skill.description}</span>
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900" />
        </div>
      )}
    </div>
  );
};
