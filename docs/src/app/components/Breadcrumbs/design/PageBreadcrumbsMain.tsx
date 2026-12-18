'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import Link from 'next/link';

type PageBreadcrumbsMainProps = {
  code: string;
};

export default function PageBreadcrumbsMain(props: PageBreadcrumbsMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Breadcrumbs</Typography>

      <Demo>
        <PageBreadcrumbsMainPreview />
        <PageBreadcrumbsMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/'>
          Главная
        </Breadcrumbs.Button>

        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>

        <Breadcrumbs.Button as={Link} title='Каталог' href='/components/breadcrumbs'>
          Каталог
        </Breadcrumbs.Button>

        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>

        <Breadcrumbs.Button title='Корзина'>Корзина</Breadcrumbs.Button>
      </Breadcrumbs>
    </Demo.Preview>
  );
}

function PageBreadcrumbsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
