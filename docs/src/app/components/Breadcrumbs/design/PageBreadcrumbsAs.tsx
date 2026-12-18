'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageBreadcrumbsAsConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsAs.constant';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import { Separator } from '@mosuk/ui/components/Separator';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

export default function PageBreadcrumbsAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>As</Typography>

      <Demo>
        <PageBreadcrumbsAsPreview />
        <PageBreadcrumbsAsCode />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsAsPreview() {
  // 0. Данные
  const items = PageBreadcrumbsAsConstants;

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
          as
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Breadcrumbs size={6} variant='ghost'>
                  {item.useLink ? (
                    <Breadcrumbs.Button as={Link} title='Главная' href='/'>
                      Главная
                    </Breadcrumbs.Button>
                  ) : (
                    <Breadcrumbs.Button as='span' title='Главная'>
                      Главная
                    </Breadcrumbs.Button>
                  )}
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
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageBreadcrumbsAsCode() {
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
        <Breadcrumbs.Button title='Link'>Link</Breadcrumbs.Button>
      </Breadcrumbs>
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as='span' title='Главная'>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <ChevronRight strokeWidth={1.5} />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='span'>span</Breadcrumbs.Button>
      </Breadcrumbs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
