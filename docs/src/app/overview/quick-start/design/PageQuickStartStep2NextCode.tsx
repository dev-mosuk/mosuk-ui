import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';

export default function PageQuickStartStep2NextCode() {
  // 0. Данные
  const code = dedent`
    @import "@mosuk/ui";
  `;

  // 1. Рендер
  return <Code language='css' code={code} />;
}
