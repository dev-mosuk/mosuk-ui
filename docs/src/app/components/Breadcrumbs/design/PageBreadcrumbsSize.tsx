'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageBreadcrumbsSizeConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsSize.constant';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import { Separator } from '@mosuk/ui/components/Separator';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

export default function PageBreadcrumbsSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Size</Typography>

      <Demo>
        <PageBreadcrumbsSizePreview />
        <PageBreadcrumbsSizeCode />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsSizePreview() {
  // 0. Данные
  const sizes = PageBreadcrumbsSizeConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Breadcrumbs size={item.size} variant='ghost'>
                  <Breadcrumbs.Button as={Link} title='Главная' href='/'>
                    Главная
                  </Breadcrumbs.Button>
                  <Breadcrumbs.Icon>
                    <ChevronRight strokeWidth={1.5} />
                  </Breadcrumbs.Icon>
                  <Breadcrumbs.Button title={item.name}>
                    {item.name}
                  </Breadcrumbs.Button>
                </Breadcrumbs>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageBreadcrumbsSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Breadcrumbs size={6} variant='ghost'>
      <Breadcrumbs.Button as={Link} title='Главная' href='/'>
        Главная
      </Breadcrumbs.Button>
      <Breadcrumbs.Icon>
        <ChevronRight strokeWidth={1.5} />
      </Breadcrumbs.Icon>
      <Breadcrumbs.Button title='Путь'>Путь</Breadcrumbs.Button>
    </Breadcrumbs>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
