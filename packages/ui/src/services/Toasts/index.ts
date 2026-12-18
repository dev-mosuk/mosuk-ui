import { ToastType, ToastVariant } from '@/services/Toasts/enums/Toasts.enums';
import type {
  ToastAction,
  ToastData,
  ToastEntry,
  ToastIcon,
  ToastOptions,
  ToastsApi,
  ToastsServiceProps,
} from '@/services/Toasts/Toasts.service';
import { toastsService } from '@/services/Toasts/Toasts.service';

export {
  toastsService,
  type ToastAction,
  type ToastData,
  type ToastEntry,
  type ToastIcon,
  type ToastOptions,
  type ToastsApi,
  type ToastsServiceProps,
};

export namespace ToastsService {
  export type Props = ToastsServiceProps;

  export const ENUMS = {
    Type: ToastType,
    Variant: ToastVariant,
  };
}