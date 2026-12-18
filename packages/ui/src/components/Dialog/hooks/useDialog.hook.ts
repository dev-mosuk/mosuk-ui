import type { DialogContextProps } from '@/components/Dialog/contexts/Dialog.context';
import { DialogContext } from '@/components/Dialog/contexts/Dialog.context';
import { useContext } from 'react';

export type UseDialogProps = DialogContextProps;

export function useDialog(): UseDialogProps {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error('useDialog must be used within Dialog');
  }

  return context;
}
