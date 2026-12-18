import type { FileContextProps } from '@/components/File/contexts/context.interface';
import { createContext } from 'react';

export const FileContext = createContext<FileContextProps | null>(null);
