import type { SegmentContextProps } from '@/components/segment/.partials/contexts/context.interface';
import type { ReactNode } from 'react';

export interface SegmentProviderProps extends SegmentContextProps {
  children?: ReactNode;
}
