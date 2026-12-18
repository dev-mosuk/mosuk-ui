'use client';

import { PageCodeSampleConstants } from '@/app/components/Code/constants/PageCodeSample.constant';

import usePageCodeSyntax from '@/app/components/Code/hooks/usePageCodeSyntax.hook';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Code } from '@mosuk/ui/components/Code';
import { ThemeProvider } from '@mosuk/ui/providers/Theme';
import { Button } from '@mosuk/ui/components/Button';

type PageCodeMainProps = {
  code: string;
};

export default function PageCodeMain(props: PageCodeMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Code</Typography>

      <Demo>
        <PageCodeMainPreview />
        <PageCodeMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageCodeMainPreview() {
  // 0. Данные
  const syntax = usePageCodeSyntax();

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('p-0', 'overflow-hidden')}>
      <Code
        language='tsx'
        code={PageCodeSampleConstants.tsx}
        syntax={syntax}
      />
    </Demo.Preview>
  );
}

function PageCodeMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
