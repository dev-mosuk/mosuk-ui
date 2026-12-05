import { FieldsetContextProps } from '@/components/fieldset/.partials/contexts/context.interface';
import { createContext } from 'react';

export const FieldsetContext = createContext<FieldsetContextProps | null>(null);
