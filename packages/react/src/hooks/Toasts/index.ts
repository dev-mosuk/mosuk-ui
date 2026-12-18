import { useToasts as BaseUseToasts } from '@/hooks/Toasts/useToasts.hook';
import type { UseToastsProps } from '@/hooks/Toasts/useToasts.hook';

export const useToasts = BaseUseToasts;

export namespace useToasts {
  export type Props = UseToastsProps;
}