'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageBreadcrumbsSeparatorConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsSeparator.constant';
import classNames from 'classnames';
import { ChevronRight, Circle, Slash } from 'lucide-react';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
import { Separator } from '@mosuk/ui/components/Separator';
import Link from 'next/link';
import { Fragment } from 'react/jsx-runtime';

export default function PageBreadcrumbsSeparator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='separator' className='scroll-mt-14'>Separator</Typography>

      <Demo>
        <PageBreadcrumbsSeparatorPreview />
        <PageBreadcrumbsSeparatorCode />
      </Demo>
    </Section>
  );
}

function PageBreadcrumbsSeparatorPreview() {
  // 0. Данные
  const items = PageBreadcrumbsSeparatorConstants;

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
          Icon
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
                  <Breadcrumbs.Button as={Link} title='Главная' href='/'>
                    Главная
                  </Breadcrumbs.Button>
                  <Breadcrumbs.Icon>
                    {item.kind === 'slash' ? (
                      <Slash strokeWidth={1.5} />
                    ) : item.kind === 'dot' ? (
                      <Circle strokeWidth={1.5} className={classNames('fill-current')} />
                    ) : (
                      <ChevronRight strokeWidth={1.5} />
                    )}
                  </Breadcrumbs.Icon>
                  <Breadcrumbs.Button title='Текущая'>Текущая</Breadcrumbs.Button>
                </Breadcrumbs>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.hint}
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

function PageBreadcrumbsSeparatorCode() {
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
        <Breadcrumbs.Button title='Текущая'>Текущая</Breadcrumbs.Button>
      </Breadcrumbs>
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/'>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <Slash strokeWidth={1.5} />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='Текущая'>Текущая</Breadcrumbs.Button>
      </Breadcrumbs>
      <Breadcrumbs size={6} variant='ghost'>
        <Breadcrumbs.Button as={Link} title='Главная' href='/'>
          Главная
        </Breadcrumbs.Button>
        <Breadcrumbs.Icon>
          <Circle strokeWidth={1.5} className='fill-current' />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Button title='Текущая'>Текущая</Breadcrumbs.Button>
      </Breadcrumbs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
