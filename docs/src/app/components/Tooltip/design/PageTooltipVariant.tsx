'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTooltipVariantConstants } from '@/app/components/Tooltip/constants/PageTooltipVariant.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Tooltip } from '@mosuk/ui/components/Tooltip';
import { Fragment } from 'react/jsx-runtime';

export default function PageTooltipVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageTooltipVariantPreview />
        <PageTooltipVariantCode />
      </Demo>
    </Section>
  );
}

function PageTooltipVariantPreview() {
  // 0. Данные
  const variants = PageTooltipVariantConstants;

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
                <Tooltip>
                  <Tooltip.Open as={Button} variant='secondary' size={8}>
                    Наведите
                  </Tooltip.Open>
                  <Tooltip.Content
                    variant={item.variant}
                    side='top'
                    className={classNames('px-2 py-1', 'text-sm')}
                  >
                    {item.variant}
                    <Tooltip.Content.Arrow />
                  </Tooltip.Content>
                </Tooltip>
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

function PageTooltipVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Tooltip key={index}>
          <Tooltip.Open as={Button} variant='secondary' size={8}>
            Наведите
          </Tooltip.Open>
          <Tooltip.Content
            variant={variant}
            side='top'
            className={classNames('px-2 py-1', 'text-sm')}
          >
            {variant}
            <Tooltip.Content.Arrow />
          </Tooltip.Content>
        </Tooltip>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
