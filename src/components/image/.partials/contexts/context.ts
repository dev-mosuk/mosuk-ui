import { ImageContextProps } from '@/components/image/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ImageContext = createContext<ImageContextProps | null>(null);
