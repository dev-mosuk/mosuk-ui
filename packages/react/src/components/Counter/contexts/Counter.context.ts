import { createContext } from 'react';
import type { CounterAnimation } from '@/components/Counter/enums/Counter.enums';

export interface CounterContextProps {
  value: number;
  animation: CounterAnimation | `${CounterAnimation}`;
  maximumFractionDigits: number;
  formatValue: (value: number) => string;
}

export const CounterContext = createContext<CounterContextProps | null>(null);

