'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { InputOtp } from '@mosuk/ui/components/InputOtp';
import { useState } from 'react';

type PageInputOtpMainProps = {
  code: string;
};

export default function PageInputOtpMain(props: PageInputOtpMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='input-otp' className='scroll-mt-14'>
        InputOtp
      </Typography>

      <Demo>
        <PageInputOtpMainPreview />
        <PageInputOtpMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageInputOtpMainPreview() {
  // 0. Состояние
  const [value, setValue] = useState('');

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <InputOtp
        length={4}
        size={9}
        variant='outline'
        value={value}
        onValueChange={(next) => setValue(next)}
      >
        {Array.from({ length: 4 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
    </Demo.Preview>
  );
}

function PageInputOtpMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
