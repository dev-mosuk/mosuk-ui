'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function PageFieldsetHint() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='hint' className='scroll-mt-14'>Hint</Typography>

      <Demo>
        <PageFieldsetHintPreview />
        <PageFieldsetHintCode />
      </Demo>
    </Section>
  );
}

function PageFieldsetHintPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-8')}
    >
      <Fieldset className={classNames('w-full max-w-md')}>
        <Fieldset.Field>
          <Fieldset.Field.Label>Электронная почта</Fieldset.Field.Label>
          <Fieldset.Field.Input
            type='email'
            defaultValue='непочта'
            placeholder='Электронная почта'
            className={classNames('input-8')}
          />
        </Fieldset.Field>
        <Fieldset.Hint type={Fieldset.ENUMS.Type.Error}>
          Укажите адрес в формате name@domain.ru
        </Fieldset.Hint>
      </Fieldset>
    </Demo.Preview>
  );
}

function PageFieldsetHintCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
      <Fieldset className={classNames('w-full max-w-md')}>
        <Fieldset.Field>
          <Fieldset.Field.Label>Электронная почта</Fieldset.Field.Label>
          <Fieldset.Field.Input
            type='email'
            defaultValue='непочта'
            placeholder='Электронная почта'
            className={classNames('input-8')}
          />
        </Fieldset.Field>
        <Fieldset.Hint type={Fieldset.ENUMS.Type.Error}>
          Укажите адрес в формате name@domain.ru
        </Fieldset.Hint>
      </Fieldset>
  );
};`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
