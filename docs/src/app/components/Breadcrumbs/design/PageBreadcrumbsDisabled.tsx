'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageBreadcrumbsDisabledConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsDisabled.constant';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import { Separator } from '@mosuk/ui/components/Separator';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

export default function PageBreadcrumbsDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageBreadcrumbsDisabledPreview />
        <PageBreadcrumbsDisabledCode />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsDisabledPreview() {
  // 0. Данные
  const states = PageBreadcrumbsDisabledConstants;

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
          isDisabled
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Breadcrumbs size={6} variant='ghost'>
                  <Breadcrumbs.Button
                    as={Link}
                    title='Главная'
                    href='/'
                    isDisabled={item.isDisabled || undefined}
                  >
                    Главная
                  </Breadcrumbs.Button>
                  <Breadcrumbs.Icon>
                    <ChevronRight strokeWidth={1.5} />
                  </Breadcrumbs.Icon>
                  <Breadcrumbs.Button
                    title={item.name}
                    isDisabled={item.isDisabled || undefined}
                  >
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
                  {item.isDisabled ? 'true' : 'false'}
                </Typography>
              </div>
            </li>

            {index !== states.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageBreadcrumbsDisabledCode() {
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
        <Breadcrumbs.Button title='Активно'>Активно</Breadcrumbs.Button>
      </Breadcrumbs>
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/' isDisabled>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='Отключено' isDisabled>
          Отключено
        </Breadcrumbs.Button>
      </Breadcrumbs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
