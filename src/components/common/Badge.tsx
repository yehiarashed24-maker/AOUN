import React from 'react';
import { cn } from '../../utils/formatters';

type BadgeTone = 'blue' | 'navy' | 'gold' | 'success' | 'warning' | 'danger' | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: 'bg-[#EAF4FC] text-[#12548A] border-[#D3E6F6]',
  navy: 'bg-[#102A43] text-white border-[#102A43]',
  gold: 'bg-[#FAF2E1] text-[#8C6115] border-[#ECD7AA]',
  success: 'bg-[#ECF7F1] text-[#175B3A] border-[#C9E6D6]',
  warning: 'bg-[#FEF7E6] text-[#8A5A0A] border-[#F2DCAA]',
  danger: 'bg-[#FDF0F0] text-[#9B2226] border-[#F1CCCC]',
  neutral: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
};

export const Badge: React.FC<BadgeProps> = ({ tone = 'blue', className, children }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium leading-none whitespace-nowrap',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
};
