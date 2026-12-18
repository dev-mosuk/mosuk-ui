import type { Toast } from '@mosuk/ui/components/Toast';

export interface CookieAlertProps extends Omit<Toast.Props, 'children' | 'toast'> {
  onConfirm: () => void;
}
