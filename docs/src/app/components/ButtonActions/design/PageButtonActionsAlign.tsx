'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export default function PageButtonActionsAlign() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='align' className='scroll-mt-14'>
        Align
      </Typography>

      <Demo>
        <PageButtonActionsAlignPreview />
        <PageButtonActionsAlignCode />
      </Demo>
    </Section>
  );
}

function PageButtonActionsAlignPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['start', 'center', 'end', 'justify'] as const).map((item, index) => (
        <ButtonActions
          key={index}
          align={item}
          className={classNames('w-full', 'gap-2')}
        >
          <Button variant='ghost'>{item}</Button>
          <Button>OK</Button>
        </ButtonActions>
      ))}
    </Demo.Preview>
  );
}

function PageButtonActionsAlignCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <ButtonActions align='end' className='w-full'>
      <Button variant='ghost'>Отмена</Button>
      <Button>Сохранить</Button>
    </ButtonActions>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
