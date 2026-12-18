import { Article } from '@/shared/app/components/Article';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageQuickStartOrder() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='order' className='scroll-mt-14'>
          CSS первым в layout
        </Typography>
        <Typography variant='tertiary' type='p2'>
          В корневом <code>layout.tsx</code> глобальный CSS - первый импорт.
          Комментарий <code>organize-imports-ignore</code> не даёт Prettier
          поднять AppLayout выше CSS. Кто первый объявил слой{' '}
          <code>@mosuk/ui</code>, тот фиксирует каскад.
        </Typography>
      </Article>
      <PageQuickStartOrderCode />
    </Section>
  );
}

function PageQuickStartOrderCode() {
  // 0. Данные
  const code = dedent`
    // organize-imports-ignore -- layout.css выше providers: иначе слои kit едут.
    import '@/app/layout.css';
    import { ThemeProvider } from '@mosuk/ui/providers/Theme';
    import classNames from 'classnames';
    import { Nunito } from 'next/font/google';

    const nunito = Nunito({
      subsets: ['latin', 'cyrillic'],
      weight: ['400', '500', '600', '700'],
    });

    export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang='ru' className={classNames(nunito.className)} suppressHydrationWarning>
          <body>
            <ThemeProvider>{children}</ThemeProvider>
          </body>
        </html>
      );
    }
  `;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
