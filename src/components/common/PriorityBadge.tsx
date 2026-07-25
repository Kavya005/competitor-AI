import React from 'react';
import { AlertPriority } from '../../types';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

interface PriorityBadgeProps {
  priority: AlertPriority;
  size?: 'sm' | 'md';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, size = 'md' }) => {
  const isSm = size === 'sm';
  
  switch (priority) {
    case 'High':
      return (
        <span className={`inline-flex items-center gap-1 font-semibold rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 ${isSm ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs'}`}>
          <AlertTriangle className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          HIGH PRIORITY
        </span>
      );
    case 'Medium':
      return (
        <span className={`inline-flex items-center gap-1 font-semibold rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 ${isSm ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs'}`}>
          <AlertCircle className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          MEDIUM PRIORITY
        </span>
      );
    case 'Low':
      return (
        <span className={`inline-flex items-center gap-1 font-semibold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 ${isSm ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs'}`}>
          <Info className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          LOW PRIORITY
        </span>
      );
    default:
      return null;
  }
};
