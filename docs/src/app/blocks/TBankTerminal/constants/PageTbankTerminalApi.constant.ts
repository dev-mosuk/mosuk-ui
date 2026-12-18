import type { ApiItem } from '@/shared/app/components/Api';

export const PageTbankTerminalApiConstants: ApiItem[] = [
  {
    name: 'config',
    typeSummary: 'object',
    type: 'TBankTerminalConfig',
    description:
      'Обязательный конфиг: terminalKey и paymentStartCallback, плюс theme, router, language, status.',
  },
  {
    name: 'config.terminalKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ терминала Т-Банка.',
  },
  {
    name: 'config.paymentStartCallback',
    typeSummary: 'function',
    type: '() => Promise<string>',
    description: 'Стартует оплату и возвращает paymentId / paymentUrl.',
  },
  {
    name: 'config.theme',
    typeSummary: 'union',
    type: "'light' | 'dark'",
    description: 'Тема виджета.',
  },
  {
    name: 'config.router',
    typeSummary: 'object',
    type: '{ deepLinkRedirectCallback?, deepLinksRedirectCallback?, redirectCallback? }',
    description: 'Колбэки редиректов и deep link.',
  },
  {
    name: 'config.language.changedCallback',
    typeSummary: 'function',
    type: '(lang: string) => Promise<void>',
    description: 'Смена языка виджета.',
  },
  {
    name: 'config.status.changedCallback',
    typeSummary: 'function',
    type: '(status: string) => Promise<void>',
    description: 'Смена статуса оплаты.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент обёртки.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
];
