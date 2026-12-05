import { UploadContextProps } from '@/components/upload/.partials/contexts/context.interface';
import { createContext } from 'react';

export const UploadContext = createContext<UploadContextProps | null>(null);
