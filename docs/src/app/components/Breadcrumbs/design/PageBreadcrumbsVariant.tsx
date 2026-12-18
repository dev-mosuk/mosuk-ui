'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageBreadcrumbsVariantConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsVariant.constant';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import { Separator } from '@mosuk/ui/components/Separator';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

export default function PageBreadcrumbsVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variant</Typography>

      <Demo>
        <PageBreadcrumbsVariantPreview />
        <PageBreadcrumbsVariantCode />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsVariantPreview() {
  // 0. Данные
  const variants = PageBreadcrumbsVariantConstants;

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
          variant
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Breadcrumbs size={6} variant={item.variant}>
                  <Breadcrumbs.Button as={Link} title='Главная' href='/'>
                    Главная
                  </Breadcrumbs.Button>
                  <Breadcrumbs.Icon>
                    <ChevronRight strokeWidth={1.5} />
                  </Breadcrumbs.Icon>
                  <Breadcrumbs.Button title={item.variant}>
                    {item.variant}
                  </Breadcrumbs.Button>
                </Breadcrumbs>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageBreadcrumbsVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/'>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='ghost'>ghost</Breadcrumbs.Button>
      </Breadcrumbs>
      <Breadcrumbs size={6} variant='outline'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/'>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='outline'>outline</Breadcrumbs.Button>
      </Breadcrumbs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
