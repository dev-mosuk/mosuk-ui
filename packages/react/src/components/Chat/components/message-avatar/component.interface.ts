import type { Image } from '@/components/Image';

export type ChatMessageAvatarProps = Omit<Image.Props, 'children'> & {
  src?: string;
  alt?: string;
  fallback?: string;
};
