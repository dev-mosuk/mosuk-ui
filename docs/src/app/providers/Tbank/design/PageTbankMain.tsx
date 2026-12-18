import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { TBankProvider } from '@mosuk/ui/providers/Tbank';

type PageTbankMainProps = {
  code: string;
};

export default function PageTbankMain(props: PageTbankMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>TBankProvider</Typography>

      <PageTbankMainCode code={props.code} />
    </Section>
  );
}

function PageTbankMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
