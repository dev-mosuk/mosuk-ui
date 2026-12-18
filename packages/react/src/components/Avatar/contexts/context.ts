import type { AvatarContextProps } from '@/components/Avatar/contexts/context.interface';
import { createContext } from 'react';

export const AvatarContext = createContext<AvatarContextProps | null>(null);
