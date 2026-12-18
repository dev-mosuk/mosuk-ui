'use client';

import { CookieAlertProps } from '@/shared/app/providers/cookie/.partials/components/alert/component.interface';
import classNames from 'classnames';
import { Cookie } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Toast } from '@mosuk/ui/components/Toast';

export default function CookieAlert({ onConfirm, ...rest }: CookieAlertProps) {
  return (
    <Toast
      {...rest}
      className={classNames('block', 'p-3 lg:p-4', rest.className)}
    >
      <article className={classNames('flex flex-col gap-2')}>
        <div className={classNames('flex items-center gap-2.5')}>
          <Cookie
            strokeWidth={2}
            className={classNames('size-4 min-w-4 min-h-4', 'text-primary-500')}
            aria-hidden={true}
          />

          <span
            className={classNames('mt-px', 'text-sm', 'text-black font-normal')}
          >
            Используем куки
          </span>
        </div>

        <p
          className={classNames(
            'text-xs',
            'text-black font-light',
            'leading-relaxed',
          )}
        >
          Это чтобы сайт работал лучше. Оставаясь с нами, вы соглашаетесь на
          использование файлов куки.
        </p>
      </article>

      <nav
        className={classNames(
          'flex items-center justify-end gap-2',
          'w-full',
          'mt-4',
        )}
      >
        <Toast.Close as={Button} variant='primary' size={8} onClick={onConfirm}>
          Хорошо
        </Toast.Close>
      </nav>
    </Toast>
  );
}
