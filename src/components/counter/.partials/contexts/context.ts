import type { CounterContextProps } from '@/components/counter/.partials/contexts/context.interface';
import { createContext } from 'react';

export const CounterContext = createContext<CounterContextProps | null>(null);
