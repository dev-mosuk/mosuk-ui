'use client';

import cookieService from '@/shared/app/providers/cookie/.partials/services/service';
import CookieContext from '@/shared/app/providers/cookie/context/context';
import type { Cookie } from '@/shared/app/providers/cookie/context/context.interface';
import { CookieProviderProps } from '@/shared/app/providers/cookie/provider.interface';
import CookieSubscriber from '@/shared/app/providers/cookie/subscriber/subscriber';
import { useCallback, useEffect, useState } from 'react';

export default function CookieProvider({ children }: CookieProviderProps) {
  // 0. Состояние
  const [cookie, setCookie] = useState<Cookie | null>(cookieService.read());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 1. Гидрация из storage
  useEffect(() => {
    try {
      setIsLoading(true);
      setCookie(cookieService.read());
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 2. Persist и CRUD
  const create = useCallback((cookieData: Cookie) => {
    cookieService.create(cookieData);
    setCookie(cookieData);
  }, []);

  const update = useCallback((data: Cookie) => {
    cookieService.update(data);
    setCookie(cookieService.read());
  }, []);

  const deleteCookie = useCallback(() => {
    cookieService.delete();
    setCookie(null);
  }, []);

  // 3. Рендер
  return (
    <CookieContext.Provider
      value={{
        cookie,
        create,
        update,
        delete: deleteCookie,
        isLoading,
        setIsLoading,
      }}
    >
      <CookieSubscriber>{children}</CookieSubscriber>
    </CookieContext.Provider>
  );
}
