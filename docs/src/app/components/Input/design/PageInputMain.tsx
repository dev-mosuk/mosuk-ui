'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { useState } from 'react';

type PageInputMainProps = {
  code: string;
};

export default function PageInputMain(props: PageInputMainProps) {
  // 0. Состояние
  const [value, setValue] = useState('');

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='input' className='scroll-mt-14'>
        Input
      </Typography>

      <Demo>
        <Demo.Preview
          className={classNames('flex items-center justify-center', 'h-48')}
        >
          <Input
            type='email'
            size={9}
            variant='outline'
            placeholder='name@mosuk.ru'
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className='w-64'
          />
        </Demo.Preview>
        <Demo.Code language='tsx' code={props.code} />
      </Demo>
    </Section>
  );
}
