import type { UseDialogProps } from '@/components/Dialog/hooks/hook.interface';
import { DialogContext } from '@/components/Dialog/contexts/context';
import { useContext } from 'react';

export function useDialog(): UseDialogProps {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error('useDialog must be used within Dialog');
  }

  return context;
}
