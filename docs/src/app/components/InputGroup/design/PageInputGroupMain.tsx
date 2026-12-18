'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Search } from 'lucide-react';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';

type PageInputGroupMainProps = {
  code: string;
};

export default function PageInputGroupMain(props: PageInputGroupMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>InputGroup</Typography>

      <Demo>
        <PageInputGroupMainPreview />
        <PageInputGroupMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageInputGroupMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <InputGroup size={9} variant='outline' className={classNames('w-72')}>
        <InputGroup.Prefix>
          <Search strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input placeholder='Поиск' />
      </InputGroup>
    </Demo.Preview>
  );
}

function PageInputGroupMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
