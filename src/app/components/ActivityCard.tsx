import React from 'react';
import { Eye } from 'lucide-react';
import { getIcon, getActivityTypeIcon } from './iconMap';
import type { Activity } from '../data/portfolio';

interface ActivityCardProps {
  activity: Activity;
  onViewProof?: (activity: Activity) => void;
}

const STATUS_COLORS: Record<string, string> = {
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Ongoing: 'bg-blue-50 text-blue-700 border-blue-200',
  'Selected Participant': 'bg-violet-50 text-violet-700 border-violet-200',
  Awardee: 'bg-amber-50 text-amber-700 border-amber-200',
  Participant: 'bg-sky-50 text-sky-700 border-sky-200',
  Pending: 'bg-slate-100 text-slate-600 border-slate-200',
};

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onViewProof }) => {
  const typeIconKey = getActivityTypeIcon(activity.type);
  const IconComponent = getIcon(typeIconKey);
  const statusColor = STATUS_COLORS[activity.status] || STATUS_COLORS['Pending'];

  return (
    <div className="group bg-white border border-slate-200/60 rounded-md p-6 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-11 h-11 bg-slate-100 rounded-md flex items-center justify-center shrink-0 group-hover:bg-orange-50 group-hover:scale-105 transition-all">
          <IconComponent className="w-5 h-5 text-slate-600 group-hover:text-orange-600 transition-colors" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-slate-900 leading-tight mb-1 line-clamp-2">
            {activity.title}
          </h3>
          <p className="text-sm text-slate-500 font-medium truncate">
            {activity.organizer}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-500 mb-5 line-clamp-2 flex-grow">
        {activity.description}
      </p>

      {activity.proof && onViewProof && (
        <button
          type="button"
          onClick={() => onViewProof(activity)}
          className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-orange-700 hover:text-slate-900 mb-4"
        >
          <Eye className="w-3.5 h-3.5" /> View certificate
        </button>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColor}`}>
            {activity.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-500 border border-slate-200">
            {activity.type}
          </span>
        </div>
        <span className="text-xs text-slate-400 font-medium shrink-0 ml-2">
          {activity.date}
        </span>
      </div>
    </div>
  );
};
