import React from 'react';
import { SearchX } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}) => {
  return (
    <div className="rounded-xl border border-dashed border-[#C6DAEC] bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#EAF4FC] text-[#1769AA]">
        {icon ?? <SearchX className="h-6 w-6" />}
      </div>
      <h3 className="mt-4 text-lg font-bold text-[#102A43]">{title}</h3>
      <p className="mt-1.5 mx-auto max-w-md text-sm text-[#64748B]">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};
