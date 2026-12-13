import { useContext } from 'react';
import { AounContext, type AounContextValue } from '../context/AounContext';

export function useAoun(): AounContextValue {
  const ctx = useContext(AounContext);
  if (!ctx) {
    throw new Error('useAoun must be used inside AounProvider');
  }
  return ctx;
}
