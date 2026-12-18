import { ImageContext } from '@/components/Image/contexts/Image.context';
import { useContext } from 'react';
import type { ImageContextProps } from '@/components/Image/contexts/Image.context';

export type UseImageProps = ImageContextProps;

export function useImage(): UseImageProps {
  const context = useContext(ImageContext);

  if (!context) {
    throw new Error('useImage must be used within Image');
  }

  return context;
}

