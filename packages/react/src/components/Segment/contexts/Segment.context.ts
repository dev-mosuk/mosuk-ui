import { createContext } from 'react';

export interface SegmentContextProps {
  size?: number;
  orientation?: 'horizontal' | 'vertical';
}

export const SegmentContext = createContext<SegmentContextProps | null>(null);