'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export default function PageButtonActionsOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>
        Orientation
      </Typography>

      <Demo>
        <PageButtonActionsOrientationPreview />
        <PageButtonActionsOrientationCode />
      </Demo>
    </Section>
  );
}

function PageButtonActionsOrientationPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['horizontal', 'vertical'] as const).map((item, index) => (
        <ButtonActions key={index} orientation={item} className={classNames('gap-2')}>
          <Button variant='ghost'>{item}</Button>
          <Button>OK</Button>
        </ButtonActions>
      ))}
    </Demo.Preview>
  );
}

function PageButtonActionsOrientationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <ButtonActions orientation='vertical'>
      <Button variant='ghost'>Отмена</Button>
      <Button>Сохранить</Button>
    </ButtonActions>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
