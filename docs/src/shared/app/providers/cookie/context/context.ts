import { CookieContextProps } from '@/shared/app/providers/cookie/context/context.interface';
import { createContext } from 'react';

const CookieContext = createContext<CookieContextProps | null>(null);

export default CookieContext;
