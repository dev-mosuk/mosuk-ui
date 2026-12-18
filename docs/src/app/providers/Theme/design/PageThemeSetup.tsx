import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageThemeSetup() {
  // 0. Данные
  const code = `import { ThemeProvider } from '@mosuk/ui/providers/Theme';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='ru'>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`;

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Подключение</Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}
