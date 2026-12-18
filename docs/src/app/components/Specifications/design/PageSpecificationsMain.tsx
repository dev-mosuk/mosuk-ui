'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Specifications } from '@mosuk/ui/components/Specifications';

type PageSpecificationsMainProps = {
  code: string;
};

export default function PageSpecificationsMain(props: PageSpecificationsMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Specifications
      </Typography>

      <Demo>
        <PageSpecificationsMainPreview />
        <PageSpecificationsMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSpecificationsMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Specifications className={classNames('w-full max-w-xl')}>
        <Specifications.Item>
          <Specifications.Item.Term>Артикул</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>MSK-1042</Specifications.Item.Value>
        </Specifications.Item>
        <Specifications.Item>
          <Specifications.Item.Term>Материал</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>Массив дуба</Specifications.Item.Value>
        </Specifications.Item>
        <Specifications.Item>
          <Specifications.Item.Term>Гарантия</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>12 месяцев</Specifications.Item.Value>
        </Specifications.Item>
      </Specifications>
    </Demo.Preview>
  );
}

function PageSpecificationsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
