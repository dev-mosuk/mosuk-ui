import type { CounterContextProps } from '@/components/Counter/contexts/context.interface';
import { createContext } from 'react';

export const CounterContext = createContext<CounterContextProps | null>(null);
