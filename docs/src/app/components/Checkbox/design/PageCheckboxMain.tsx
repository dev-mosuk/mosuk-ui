'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { useState } from 'react';

type PageCheckboxMainProps = {
  code: string;
};

export default function PageCheckboxMain(props: PageCheckboxMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Checkbox</Typography>

      <Demo>
        <PageCheckboxMainPreview />
        <PageCheckboxMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageCheckboxMainPreview() {
  // 0. Состояние
  const [accepted, setAccepted] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <label
        htmlFor='checkbox-main-terms'
        className={classNames(
          'flex items-center gap-2',
          'cursor-pointer',
          'select-none',
        )}
      >
        <Checkbox
          id='checkbox-main-terms'
          variant='outline'
          isSelected={accepted}
          onChange={setAccepted}
          isRequired
        >
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
        <span className={classNames('text-sm', 'font-light')}>
          Согласен с условиями
        </span>
      </label>
    </Demo.Preview>
  );
}

function PageCheckboxMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
