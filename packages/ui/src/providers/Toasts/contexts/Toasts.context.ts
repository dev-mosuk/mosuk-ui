import type { ToastsApi } from '@/services/Toasts';
import { Toast as BaseUiToast } from '@base-ui/react/toast';
import { createContext } from 'react';

export type ToastsContextProps = {
  manager: ReturnType<typeof BaseUiToast.createToastManager> | null;
  toast: ToastsApi;
};

export const ToastsContext = createContext<ToastsContextProps | null>(null);