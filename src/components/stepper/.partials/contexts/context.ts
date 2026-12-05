import type { StepperContextProps } from '@/components/stepper/.partials/contexts/context.interface';
import { createContext } from 'react';

export const StepperContext = createContext<StepperContextProps | null>(null);
