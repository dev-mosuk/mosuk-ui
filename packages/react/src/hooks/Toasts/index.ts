import { useToasts as BaseUseToasts } from '@/hooks/Toasts/hook';
import type { UseToastsProps } from '@/hooks/Toasts/hook.interface';

export const useToasts = BaseUseToasts;

export namespace useToasts {
  export type Props = UseToastsProps;
}
