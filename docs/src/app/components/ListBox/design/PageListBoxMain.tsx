'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';

type PageListBoxMainProps = {
  code: string;
};

export default function PageListBoxMain(props: PageListBoxMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ListBox</Typography>

      <Demo>
        <PageListBoxMainPreview />
        <PageListBoxMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageListBoxMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-56', 'p-6')}
    >
      <ListBox
        variant='tertiary'
        defaultSelected={['published']}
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

function PageListBoxMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
