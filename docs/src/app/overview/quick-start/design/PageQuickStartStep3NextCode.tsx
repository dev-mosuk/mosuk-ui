import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';

export default function PageQuickStartStep3NextCode() {
  // 0. Данные
  const code = dedent`
   @import "@mosuk/ui";

   :root {
        --color-primary-50: #f2f4fc;
        --color-primary-100: #e3e7f8;
        --color-primary-200: #c7cff0;
        --color-primary-300: #a5b1e3;
        --color-primary-400: #6478cc;
        --color-primary-500: #1e3685;
        --color-primary-600: #192e76;
        --color-primary-700: #142766;
        --color-primary-800: #112057;
        --color-primary-900: #0d1a47;
    }
  `;

  // 1. Рендер
  return <Code language='css' code={code} />;
}
