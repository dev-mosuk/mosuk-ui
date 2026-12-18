'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export default function PageButtonActionsDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageButtonActionsDisabledPreview />
        <PageButtonActionsDisabledCode />
      </Demo>
    </Section>
  );
}

function PageButtonActionsDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <ButtonActions isDisabled className={classNames('gap-2')}>
        <Button variant='ghost'>Отмена</Button>
        <Button>Сохранить</Button>
      </ButtonActions>
    </Demo.Preview>
  );
}

function PageButtonActionsDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <ButtonActions isDisabled>
      <Button variant='ghost'>Отмена</Button>
      <Button>Сохранить</Button>
    </ButtonActions>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
