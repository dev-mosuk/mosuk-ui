import type { SegmentContextProps } from '@/components/Segment/contexts/context.interface';
import { createContext } from 'react';

export const SegmentContext = createContext<SegmentContextProps | null>(null);
