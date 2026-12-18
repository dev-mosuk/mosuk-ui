'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Fieldset } from '@mosuk/ui/components/Fieldset';

type PageFieldsetMainProps = {
  code: string;
};

export default function PageFieldsetMain(props: PageFieldsetMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Fieldset</Typography>

      <Demo>
        <PageFieldsetMainPreview />
        <PageFieldsetMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageFieldsetMainPreview() {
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
            placeholder='Электронная почта'
            className={classNames('input-8')}
          />
        </Fieldset.Field>
        <Fieldset.Hint type={Fieldset.ENUMS.Type.Info}>
          На этот адрес придёт подтверждение заказа.
        </Fieldset.Hint>
      </Fieldset>
    </Demo.Preview>
  );
}

function PageFieldsetMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
