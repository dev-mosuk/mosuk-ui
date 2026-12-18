'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipVariantConstants } from '@/app/components/Chip/constants/PageChipVariant.constant';
import classNames from 'classnames';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageChipVariantPreview />
        <PageChipVariantCode />
      </Demo>
    </Section>
  );
}

function PageChipVariantPreview() {
  // 0. Данные
  const variants = PageChipVariantConstants;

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
                <Chip size={6} variant={item.variant}>
                  {item.variant}
                </Chip>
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

function PageChipVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip variant='primary'>primary</Chip>
      <Chip variant='secondary'>secondary</Chip>
      <Chip variant='tertiary'>tertiary</Chip>
      <Chip variant='ghost'>ghost</Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
