import { ToastsContextProps } from '@/providers/Toasts/context/context.interface';
import { createContext } from 'react';

export const ToastsContext = createContext<ToastsContextProps | null>(null);
