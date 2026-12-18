import type { Cookie } from '@/shared/app/providers/cookie/context/context.interface';

export interface UseCookieProps {
  cookie: Cookie | null;

  create: (data: Cookie) => void;
  update: (data: Cookie) => void;
  delete: () => void;

  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
}
