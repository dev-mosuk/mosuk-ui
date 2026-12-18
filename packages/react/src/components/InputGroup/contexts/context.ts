import type { InputGroupContextProps } from '@/components/InputGroup/contexts/context.interface';
import { createContext } from 'react';

export const InputGroupContext = createContext<InputGroupContextProps | null>(
  null,
);
