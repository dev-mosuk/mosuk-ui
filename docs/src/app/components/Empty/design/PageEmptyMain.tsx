'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

type PageEmptyMainProps = {
  code: string;
};

export default function PageEmptyMain(props: PageEmptyMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Empty
      </Typography>

      <Demo>
        <PageEmptyMainPreview />
        <PageEmptyMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageEmptyMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Empty className={classNames('w-full max-w-xl', 'h-64')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>Пока пусто</Empty.Subject>
        <Empty.Comment>
          Добавьте первый элемент, чтобы увидеть его здесь.
        </Empty.Comment>
        <Empty.Button>Добавить</Empty.Button>
      </Empty>
    </Demo.Preview>
  );
}

function PageEmptyMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
