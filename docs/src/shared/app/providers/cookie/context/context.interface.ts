export type Cookie = {
  accepted: boolean;
};

export interface CookieContextProps {
  cookie: Cookie | null;

  create: (data: Cookie) => void;
  update: (data: Cookie) => void;
  delete: () => void;

  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
};
