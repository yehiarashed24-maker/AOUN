import React from 'react';
import { cn } from '../../utils/formatters';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'navy' | 'secondary' | 'outline' | 'gold' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-[#1769AA] text-white hover:bg-[#12548A] border border-[#1769AA]',
  navy: 'bg-[#102A43] text-white hover:bg-[#1B3B5A] border border-[#102A43]',
  secondary: 'bg-[#EAF4FC] text-[#102A43] hover:bg-[#DBEBF8] border border-[#CFE2F3]',
  outline: 'bg-white text-[#102A43] hover:bg-[#F7FAFD] border border-[#CBDCEB]',
  gold: 'bg-[#E8B65A] text-[#102A43] hover:bg-[#DDA848] border border-[#E8B65A]',
  ghost: 'bg-transparent text-[#172B4D] hover:bg-[#EAF4FC]/70 border border-transparent',
  danger: 'bg-rose-700 text-white hover:bg-rose-800 border border-rose-700',
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-9 px-3.5 text-xs font-medium gap-1.5',
  md: 'h-10 px-4.5 text-sm font-medium gap-2',
  lg: 'h-12 px-6 text-sm sm:text-[15px] font-medium gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {loading && (
        <span
          className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
};
