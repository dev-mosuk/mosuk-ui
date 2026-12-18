import type { StepperContextProps } from '@/components/Stepper/contexts/context.interface';
import { createContext } from 'react';

export const StepperContext = createContext<StepperContextProps | null>(null);
