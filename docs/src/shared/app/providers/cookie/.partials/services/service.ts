import type { Cookie } from '@/shared/app/providers/cookie/context/context.interface';
import { storageCookieService } from '@mosuk/ui/services/StorageCookie';

const COOKIE_KEY = 'cookie';

function getCookieConfig(): Partial<storageCookieService.Config> {
  const domain = process.env.NEXT_PUBLIC_APP_DOMAIN?.trim();

  return {
    expires: 180,
    path: '/',
    sameSite: 'Lax',
    ...(process.env.NODE_ENV === 'production' && {
      secure: true,
      ...(domain && {
        domain,
      }),
    }),
  };
}

const cookieService = {
  create(cookie: Cookie): void {
    storageCookieService.create(COOKIE_KEY, cookie, getCookieConfig());
  },

  read(): Cookie | null {
    return storageCookieService.read<Cookie>(COOKIE_KEY);
  },

  update(cookie: Cookie): void {
    const data = this.read();

    this.create({ ...data, ...cookie });
  },

  delete(): void {
    storageCookieService.delete(COOKIE_KEY, getCookieConfig());
  },
};

export default cookieService;
