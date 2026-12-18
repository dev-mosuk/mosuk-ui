'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { useState } from 'react';

type PageTextareaMainProps = {
  code: string;
};

export default function PageTextareaMain(props: PageTextareaMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Textarea
      </Typography>

      <Demo>
        <PageTextareaMainPreview />
        <PageTextareaMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTextareaMainPreview() {
  // 0. Состояние
  const [value, setValue] = useState('');

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Textarea
        size={9}
        variant='outline'
        rows={3}
        placeholder='Опишите задачу'
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={classNames('w-80')}
      />
    </Demo.Preview>
  );
}

function PageTextareaMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
