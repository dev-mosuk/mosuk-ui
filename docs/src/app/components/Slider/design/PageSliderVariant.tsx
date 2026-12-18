'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSliderVariantConstants } from '@/app/components/Slider/constants/PageSliderVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Slider } from '@mosuk/ui/components/Slider';
import { Fragment } from 'react/jsx-runtime';

export default function PageSliderVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageSliderVariantPreview />
        <PageSliderVariantCode />
      </Demo>
    </Section>
  );
}

function PageSliderVariantPreview() {
  // 0. Данные
  const variants = PageSliderVariantConstants;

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
              <div className={classNames('w-full', 'max-w-md')}>
                <Slider defaultValue={40} variant={item.variant}>
                  <Slider.Track>
                    <Slider.Indicator />
                    <Slider.Thumb />
                  </Slider.Track>
                </Slider>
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

function PageSliderVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary', 'outline'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Slider key={index} defaultValue={40} variant={variant}>
          <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
        </Slider>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
