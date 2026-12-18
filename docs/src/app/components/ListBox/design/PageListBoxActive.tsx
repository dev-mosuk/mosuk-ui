'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';

export default function PageListBoxActive() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='active' className='scroll-mt-14'>
        Active
      </Typography>

      <Demo>
        <PageListBoxActivePreview />
        <PageListBoxActiveCode />
      </Demo>
    </Section>
  );
}

function PageListBoxActivePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-56', 'p-6')}
    >
      <ListBox defaultSelected={['published']} className={classNames('w-64')}>
        <ListBox.Item id='draft' textValue='Черновик'>
          Черновик
          <ListBox.Item.Indicator />
        </ListBox.Item>
        <ListBox.Item id='published' textValue='Опубликован' isActive>
          Опубликован
          <ListBox.Item.Indicator />
        </ListBox.Item>
        <ListBox.Item id='archived' textValue='В архиве'>
          В архиве
          <ListBox.Item.Indicator />
        </ListBox.Item>
      </ListBox>
    </Demo.Preview>
  );
}

function PageListBoxActiveCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <ListBox defaultSelected={['published']} className={classNames('w-64')}>
      <ListBox.Item id='draft' textValue='Черновик'>
        Черновик
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='published' textValue='Опубликован' isActive>
        Опубликован
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='archived' textValue='В архиве'>
        В архиве
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
