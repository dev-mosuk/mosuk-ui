'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { useState } from 'react';

export default function PageListBoxControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageListBoxControlledPreview />
        <PageListBoxControlledCode />
      </Demo>
    </Section>
  );
}

function PageListBoxControlledPreview() {
  // 0. Состояние
  const [selected, setSelected] = useState(['published']);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3', 'p-6')}>
      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {`selected={[${selected.map((id) => `'${id}'`).join(', ')}]}`}
      </Typography>

      <ListBox
        selected={selected}
        onSelectChange={setSelected}
        className={classNames('w-64')}
      >
        <ListBox.Item id='draft' textValue='Черновик'>
          Черновик
          <ListBox.Item.Indicator />
        </ListBox.Item>
        <ListBox.Item id='published' textValue='Опубликован'>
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

function PageListBoxControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [selected, setSelected] = useState(['published']);

  return (
    <ListBox
      selected={selected}
      onSelectChange={setSelected}
      className={classNames('w-64')}
    >
      <ListBox.Item id='draft' textValue='Черновик'>
        Черновик
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='published' textValue='Опубликован'>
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
