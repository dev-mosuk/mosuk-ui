'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTabsVariantConstants } from '@/app/components/Tabs/constants/PageTabsVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Tabs } from '@mosuk/ui/components/Tabs';
import { Fragment } from 'react/jsx-runtime';

export default function PageTabsVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageTabsVariantPreview />
        <PageTabsVariantCode />
      </Demo>
    </Section>
  );
}

function PageTabsVariantPreview() {
  // 0. Данные
  const variants = PageTabsVariantConstants;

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
                <Tabs
                  defaultValue='a'
                  variant={item.variant}
                  className={classNames('w-full max-w-sm')}
                >
                  <Tabs.Header>
                    <Tabs.Header.Indicator />
                    <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
                    <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
                    <Tabs.Header.Item value='c'>C</Tabs.Header.Item>
                  </Tabs.Header>
                </Tabs>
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

function PageTabsVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Tabs defaultValue='a' variant={Tabs.ENUMS.Variant.Primary}>
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
          <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
        </Tabs.Header>
      </Tabs>

      <Tabs defaultValue='a' variant={Tabs.ENUMS.Variant.Secondary}>
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
          <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
        </Tabs.Header>
      </Tabs>

      <Tabs defaultValue='a' variant={Tabs.ENUMS.Variant.Tertiary}>
        <Tabs.Header>
          <Tabs.Header.Indicator />
          <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
          <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
        </Tabs.Header>
      </Tabs>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
