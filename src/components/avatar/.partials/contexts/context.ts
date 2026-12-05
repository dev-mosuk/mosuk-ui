import type { AvatarContextProps } from '@/components/avatar/.partials/contexts/context.interface';
import { createContext } from 'react';

export const AvatarContext = createContext<AvatarContextProps | null>(null);
