'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

type PageTBankTerminalMainProps = {
  code: string;
};

export default function PageTBankTerminalMain(props: PageTBankTerminalMainProps) {
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        TBank Terminal
      </Typography>

      <Demo>
        <Demo.Code language='tsx' code={props.code} />
      </Demo>
    </Section>
  );
}
