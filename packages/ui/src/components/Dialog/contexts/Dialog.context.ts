import type { Dialog as BaseUIDialog } from '@base-ui/react';
import { createContext } from 'react';

export interface DialogContextProps {
  keepMounted?: boolean;
  container?: BaseUIDialog.Portal.Props['container'];
}

export const DialogContext = createContext<DialogContextProps | null>(null);
