'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Time } from '@internationalized/date';
import { TimePicker } from '@mosuk/ui/components/TimePicker';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';

type PageTimePickerMainProps = {
  code: string;
};

export default function PageTimePickerMain(props: PageTimePickerMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        TimePicker
      </Typography>

      <Demo>
        <PageTimePickerMainPreview />
        <PageTimePickerMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTimePickerMainPreview() {
  // 0. Состояние
  const [time, setTime] = useState<Time | null>(new Time(9, 30));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <TimePicker
        value={time}
        onChange={setTime}
        aria-label='Время'
        className={classNames('w-40')}
      />
    </Demo.Preview>
  );
}

function PageTimePickerMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}