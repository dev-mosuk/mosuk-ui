import {
  ToastType,
  ToastVariant,
} from '@/services/Toasts/enums/Toasts.enums';
import { isValidElement, type ReactNode } from 'react';

export type ToastActionVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'outline'
  | 'ghost';

export interface ToastAction {
  children?: ReactNode;
  className?: string;
  onPress?: () => void;
  variant?: ToastActionVariant;
}

export type ToastIcon = ReactNode;

export interface ToastOptions {
  subject?: ReactNode;
  comment?: ReactNode;
  icon?: ToastIcon;
  action?: ToastAction;
  variant?: ToastVariant | `${ToastVariant}`;
}

export interface ToastData {
  icon?: ToastIcon;
  action?: ToastAction;
  variant?: ToastVariant | `${ToastVariant}`;
  customContent?: ReactNode;
}

export interface ToastEntry {
  type: ToastType;
  subject?: ReactNode;
  comment?: ReactNode;
}

type ToastOptionsWithoutSubject = Omit<ToastOptions, 'subject'>;

export interface ToastsApi {
  default(options: ToastOptions): string | undefined;
  default(
    subject: ReactNode,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined;
  primary(options: ToastOptions): string | undefined;
  primary(
    subject: ReactNode,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined;
  success(options: ToastOptions): string | undefined;
  success(
    subject: ReactNode,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined;
  warning(options: ToastOptions): string | undefined;
  warning(
    subject: ReactNode,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined;
  danger(options: ToastOptions): string | undefined;
  danger(
    subject: ReactNode,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined;
  custom(content: ReactNode): string | undefined;
  close(id?: string): void;
}

export interface ToastsServiceProps extends ToastsApi {
  manager(manager: any): void;
}

function isToastOptions(
  value: ReactNode | ToastOptions,
): value is ToastOptions {
  return (
    value !== null &&
    typeof value === 'object' &&
    !isValidElement(value) &&
    !Array.isArray(value)
  );
}

function resolveOptions(
  subjectOrOptions: ReactNode | ToastOptions,
  options?: ToastOptionsWithoutSubject,
): ToastOptions {
  if (options !== undefined) {
    return { ...options, subject: subjectOrOptions as ReactNode };
  }

  if (isToastOptions(subjectOrOptions)) {
    return subjectOrOptions;
  }

  return { subject: subjectOrOptions };
}

class ToastsService {
  private static instance: ToastsService;
  private managerRef: any = null;

  private constructor() {}

  static getInstance(): ToastsService {
    if (!ToastsService.instance) {
      ToastsService.instance = new ToastsService();
    }

    return ToastsService.instance;
  }

  manager(manager: any) {
    this.managerRef = manager;
  }

  private action(
    type: ToastType,
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    if (!this.managerRef) {
      console.error('toastsService must be used within <ToastsProvider>');

      return;
    }

    const resolved = resolveOptions(subjectOrOptions, options);

    return this.managerRef.add({
      type,
      title: resolved.subject as any,
      description: resolved.comment,
      data: {
        icon: resolved.icon,
        action: resolved.action,
        variant: resolved.variant,
      },
    });
  }

  default(
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    return this.action(ToastType.DEFAULT, subjectOrOptions, options);
  }

  primary(
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    return this.action(ToastType.PRIMARY, subjectOrOptions, options);
  }

  success(
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    return this.action(ToastType.SUCCESS, subjectOrOptions, options);
  }

  warning(
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    return this.action(ToastType.WARNING, subjectOrOptions, options);
  }

  danger(
    subjectOrOptions: ReactNode | ToastOptions,
    options?: ToastOptionsWithoutSubject,
  ): string | undefined {
    return this.action(ToastType.DANGER, subjectOrOptions, options);
  }

  custom(content: ReactNode): string | undefined {
    if (!this.managerRef) {
      console.error('toastsService must be used within <ToastsProvider>');

      return;
    }

    return this.managerRef.add({
      type: ToastType.CUSTOM,
      data: {
        customContent: content,
      },
    });
  }

  close(id?: string): void {
    if (!this.managerRef) {
      console.error('toastsService must be used within <ToastsProvider>');

      return;
    }

    this.managerRef.close(id);
  }
}

export const toastsService = ToastsService.getInstance();