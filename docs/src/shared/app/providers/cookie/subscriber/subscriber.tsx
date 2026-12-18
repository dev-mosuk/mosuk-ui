'use client';

import useCookie from '@/shared/app/hooks/cookie/hook';
import CookieAlert from '@/shared/app/providers/cookie/.partials/components/alert/component';
import cookieService from '@/shared/app/providers/cookie/.partials/services/service';
import { CookieSubscriberProps } from '@/shared/app/providers/cookie/subscriber/subscriber.interface';
import { toastsService } from '@mosuk/ui/services/Toasts';
import { useEffect } from 'react';

const COOKIE_PROMPT_DELAY_MS = 150;

export default function CookieSubscriber({ children }: CookieSubscriberProps) {
  // 0. Подготовка данных
  const { cookie, update, isLoading } = useCookie();

  // 1. Эффекты
  useEffect(() => {
    if (cookie?.accepted || isLoading) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (cookieService.read()?.accepted) {
        return;
      }

      toastsService.custom(
        <CookieAlert
          onConfirm={() => {
            update({
              accepted: true,
            });
          }}
        />,
      );
    }, COOKIE_PROMPT_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [cookie?.accepted, isLoading, update]);

  // 2. Рендер
  return children;
}
