import React from 'react';
import { Info, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const CalloutBox = ({ variant = 'info', title, content, className }) => {
  const variants = {
    info: {
      icon: Info,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-600'
    },
    warning: {
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-600'
    },
    success: {
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-600'
    },
    purple: {
      icon: Info,
      color: 'text-[#7C3AED]',
      bg: 'bg-[#EDE9FE]',
      border: 'border-[#7C3AED]'
    }
  };

  const style = variants[variant] || variants.purple;
  const Icon = style.icon;

  return (
    <div className={cn("rounded-r-lg border-l-4 p-6 my-8", style.bg, style.border, className)}>
      <div className="flex items-start gap-4">
        <div className={cn("p-1 rounded-full bg-white/50 shrink-0", style.color)}>
          <Icon size={24} />
        </div>
        <div>
          {title && (
            <h4 className={cn("font-bold text-lg mb-2 font-heading-main", style.color)}>
              {title}
            </h4>
          )}
          <div className="text-slate-700 font-body leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalloutBox;