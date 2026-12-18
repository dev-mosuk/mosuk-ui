import { Close } from '@/components/Toast/components/ToastClose';
import { CloseProps } from '@/components/Toast/components/ToastClose';
import { ToastRoot } from '@/components/Toast/components/Toast';
import type { ToastProps } from '@/components/Toast/components/Toast';
import { Item } from '@/components/Toast/components/ToastItem';
import type { ToastItemProps } from '@/components/Toast/components/ToastItem';

export const Toast = Object.assign(ToastRoot, {
  Close: Close,
  Item: Item,
});

export namespace Toast {
  export type Props = ToastProps;

  export namespace Close {
    export type Props = CloseProps;
  }

  export namespace Item {
    export type Props = ToastItemProps;
  }
}
