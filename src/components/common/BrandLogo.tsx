import React from 'react';
import { IMAGES } from '../../assets/images';
import { cn } from '../../utils/formatters';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className,
}) => {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const arabicSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className={cn(
          'flex items-center justify-center shrink-0',
          markSize,
          isLight ? 'rounded-lg bg-white p-1' : ''
        )}
      >
        <img
          src={IMAGES.logoMark}
          alt="AOUN logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex items-baseline gap-2 leading-none">
        <span
          className={cn(
            'font-bold tracking-tight',
            titleSize,
            isLight ? 'text-white' : 'text-[#102A43]'
          )}
        >
          AOUN
        </span>
        <span
          className={cn('h-4 w-px self-center', isLight ? 'bg-white/25' : 'bg-[#D9E6F2]')}
          aria-hidden="true"
        />
        <span
          className={cn(
            'font-arabic font-bold',
            arabicSize,
            isLight ? 'text-[#E8B65A]' : 'text-[#1769AA]'
          )}
        >
          عَوْن
        </span>
      </div>
    </div>
  );
};
