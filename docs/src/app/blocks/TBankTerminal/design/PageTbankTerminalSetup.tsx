import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Demo } from '@/shared/app/components/Demo';
import { TBankProvider } from '@mosuk/ui/providers/Tbank';

export default function PageTbankTerminalSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Провайдер</Typography>

      <PageTbankTerminalSetupCode />
    </Section>
  );
}

function PageTbankTerminalSetupCode() {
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
  return (
    <Demo>
      <Demo.Code language='tsx' code={code} />
    </Demo>
  );
}
