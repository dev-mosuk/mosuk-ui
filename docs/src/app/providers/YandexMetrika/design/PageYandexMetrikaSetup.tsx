import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

export default function PageYandexMetrikaSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Корень приложения</Typography>

      <PageYandexMetrikaSetupCode />
    </Section>
  );
}

function PageYandexMetrikaSetupCode() {
  // 0. Данные
  const code = `
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <YandexMetrikaProvider id={process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID!}>
      {children}
    </YandexMetrikaProvider>
  );
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
