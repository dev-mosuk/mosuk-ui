import { ToastsContext } from '@/providers/Toasts/contexts/Toasts.context';
import type { ToastsContextProps } from '@/providers/Toasts/contexts/Toasts.context';
import { useContext } from 'react';

export type UseToastsProps = ToastsContextProps;

export function useToasts(): UseToastsProps {
  const context = useContext(ToastsContext);

  if (!context) {
    throw new Error('useToasts must be used within <ToastsProvider>');
  }

  return context;
}