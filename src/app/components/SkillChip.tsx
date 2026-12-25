import React, { useState } from 'react';
import { getIcon } from './iconMap';
import type { SkillItem } from '../data/portfolio';

export const SkillChip: React.FC<{ skill: SkillItem }> = ({ skill }) => {
  const [show, setShow] = useState(false);
  const has = !!skill.description;
  const Icon = getIcon(skill.iconKey);
  return (
    <li className="relative">
      <span
        tabIndex={has ? 0 : undefined}
        className={`inline-flex items-center gap-2 border border-ink/30 bg-paper-2 px-3 py-2 font-mono text-[12px] leading-none hover:bg-ink hover:text-paper hover:border-ink transition-colors ${has ? 'cursor-help' : 'cursor-default'}`}
        onMouseEnter={() => has && setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => has && setShow(true)}
        onBlur={() => setShow(false)}
      >
        <Icon className="w-4 h-4 shrink-0 text-signal" />{skill.name}{has && <span className="text-signal -ml-1" aria-hidden>*</span>}
      </span>
      {has && show && (
        <span role="tooltip" className="absolute z-20 bottom-full left-0 mb-2 w-56 bg-ink text-paper px-3 py-2 text-xs leading-snug normal-case shadow-[4px_4px_0_0_rgba(194,59,18,.9)] pointer-events-none">
          {skill.description}
        </span>
      )}
    </li>
  );
};
