import type { SegmentContextProps } from '@/components/segment/.partials/contexts/context.interface';
import { createContext } from 'react';

export const SegmentContext = createContext<SegmentContextProps | null>(null);
