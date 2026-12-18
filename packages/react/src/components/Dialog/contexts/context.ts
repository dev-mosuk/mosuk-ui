import type { DialogContextProps } from '@/components/Dialog/contexts/context.interface';
import { createContext } from 'react';

export const DialogContext = createContext<DialogContextProps | null>(null);
