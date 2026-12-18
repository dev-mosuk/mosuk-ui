import { ImageContextProps } from '@/components/Image/contexts/context.interface';
import { createContext } from 'react';

export const ImageContext = createContext<ImageContextProps | null>(null);
