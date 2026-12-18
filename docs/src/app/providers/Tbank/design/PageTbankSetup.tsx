import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { TBankProvider } from '@mosuk/ui/providers/Tbank';

export default function PageTbankSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Корень приложения</Typography>

      <PageTbankSetupCode />
    </Section>
  );
}

function PageTbankSetupCode() {
  // 0. Данные
  const code = `
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TBankProvider>{children}</TBankProvider>;
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
