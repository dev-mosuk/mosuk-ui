import { Article } from '@/shared/app/components/Article';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import '@/app/layout.css';
    import { Nunito } from 'next/font/google';
import classNames from 'classnames';

export default function PageQuickStartOrder() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='order' className='scroll-mt-14'>Импортируйте CSS первым</Typography>

        <Typography variant='tertiary' type='p2'>
          В корневом layout.tsx глобальный CSS должен быть первым импортом.
          Модули kit объявляют слой mosuk-ui без списка: кто первый в документе,
          тот фиксирует каскад. Комментарий organize-imports-ignore не даёт
          Prettier поднять AppLayout выше CSS.
        </Typography>
      </Article>

      <PageQuickStartOrderCode />
    </Section>
  );
}

function PageQuickStartOrderCode() {
  // 0. Данные
  const code = dedent`
        
    export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang='ru' className={classNames(nunito.className)}>
          <body>
              {children}
          </body>
        </html>
      );
    }
  `;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
