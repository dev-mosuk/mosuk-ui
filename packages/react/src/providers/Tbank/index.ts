import { TBankProvider as BaseTBankProvider } from '@/providers/Tbank/Tbank.provider';
import type { TBankProviderProps } from '@/providers/Tbank/Tbank.provider';
import { createElement } from 'react';

export const TBankProvider = (props: TBankProviderProps) =>
  createElement(BaseTBankProvider, props);

export namespace TBankProvider {
  export type Props = TBankProviderProps;
}