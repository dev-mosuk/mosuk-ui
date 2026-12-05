import type { InputGroupContextProps } from '@/components/input-group/.partials/contexts/context.interface';
import { createContext } from 'react';

export const InputGroupContext = createContext<InputGroupContextProps | null>(
  null,
);
