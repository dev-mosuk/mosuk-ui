import type { UseImageProps } from '@/components/Image/hooks/hook.interface';
import { ImageContext } from '@/components/Image/contexts/context';
import { useContext } from 'react';

export function useImage(): UseImageProps {
  const context = useContext(ImageContext);

  if (!context) {
    throw new Error('useImage must be used within Image');
  }

  return context;
}
