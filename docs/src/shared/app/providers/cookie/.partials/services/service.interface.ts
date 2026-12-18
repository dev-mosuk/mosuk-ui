import type { Cookie } from '@/shared/app/providers/cookie/context/context.interface';

export interface CookieService {
  create(cookie: Cookie): void;
  read(): Cookie | null;
  update(cookie: Cookie): void;
  delete(): void;
}
