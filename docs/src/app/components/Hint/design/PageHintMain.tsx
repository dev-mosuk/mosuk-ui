'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Info } from 'lucide-react';
import { Hint } from '@mosuk/ui/components/Hint';

type PageHintMainProps = {
  code: string;
};

export default function PageHintMain(props: PageHintMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Hint
      </Typography>

      <Demo>
        <PageHintMainPreview />
        <PageHintMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageHintMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'px-8', 'h-48')}
    >
      <Hint variant='primary'>
        <Info aria-hidden strokeWidth={2} />
        Укажите телефон в формате +7 999 123-45-67
      </Hint>
    </Demo.Preview>
  );
}

function PageHintMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
