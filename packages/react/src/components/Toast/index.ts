import { Close } from '@/components/Toast/components/close/component';
import { CloseProps } from '@/components/Toast/components/close/component.interface';
import { ToastRoot } from '@/components/Toast/components/component';
import type { ToastProps } from '@/components/Toast/components/component.interface';
import { Item } from '@/components/Toast/components/item/component';
import type { ToastItemProps } from '@/components/Toast/components/item/component.interface';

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
