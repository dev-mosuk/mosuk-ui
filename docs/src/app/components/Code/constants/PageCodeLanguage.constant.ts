import { PageCodeSampleConstants } from '@/app/components/Code/constants/PageCodeSample.constant';

export const PageCodeLanguageConstants = [
  {
    language: 'tsx',
    label: 'tsx',
    code: PageCodeSampleConstants.tsx,
  },
  {
    language: 'css',
    label: 'css',
    code: PageCodeSampleConstants.css,
  },
  {
    language: 'bash',
    label: 'bash',
    code: PageCodeSampleConstants.bash,
  },
  {
    language: 'json',
    label: 'json',
    code: PageCodeSampleConstants.json,
  },
] as const;
