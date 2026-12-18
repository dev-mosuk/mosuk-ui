import { FieldsetContextProps } from '@/components/Fieldset/contexts/context.interface';
import { createContext } from 'react';

export const FieldsetContext = createContext<FieldsetContextProps | null>(null);
