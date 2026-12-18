import { UploadContextProps } from '@/components/Upload/contexts/context.interface';
import { createContext } from 'react';

export const UploadContext = createContext<UploadContextProps | null>(null);
