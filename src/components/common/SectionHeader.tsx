import React from 'react';
import { cn } from '../../utils/formatters';

interface SectionHeaderProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  align = 'left',
  light = false,
  className,
}) => {
  return (
    <div
      className={cn(
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className
      )}
    >
      <h2
        className={cn(
          'text-3xl sm:text-[38px] leading-[1.15] tracking-[-0.02em]',
          light ? 'text-white' : 'text-[#102A43]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-3.5 text-[15px] sm:text-base leading-relaxed',
            light ? 'text-slate-300' : 'text-[#5B6E84]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
