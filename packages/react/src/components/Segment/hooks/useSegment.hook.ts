import {
  SegmentContext,
  type SegmentContextProps,
} from '@/components/Segment/contexts/Segment.context';
import { useContext } from 'react';

export type UseSegmentProps = SegmentContextProps;

export function useSegment(): UseSegmentProps {
  const context = useContext(SegmentContext);

  if (!context) {
    throw new Error('useSegment must be used within Segment');
  }

  return context;
}
