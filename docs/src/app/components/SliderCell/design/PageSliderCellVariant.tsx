'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSliderCellVariantConstants } from '@/app/components/SliderCell/constants/PageSliderCellVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { CellSlider } from '@mosuk/ui/components/SliderCell';
import { Fragment } from 'react/jsx-runtime';

export default function PageSliderCellVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageSliderCellVariantPreview />
        <PageSliderCellVariantCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellVariantPreview() {
  // 0. Данные
  const variants = PageSliderCellVariantConstants;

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
                <CellSlider defaultValue={55} variant={item.variant}>
                  <CellSlider.Label>Яркость</CellSlider.Label>
                  <CellSlider.Value />
                  <CellSlider.Track>
                    <CellSlider.Indicator />
                    <CellSlider.Thumb />
                  </CellSlider.Track>
                </CellSlider>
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

function PageSliderCellVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <CellSlider key={index} defaultValue={55} variant={variant}>
          <CellSlider.Label>Яркость</CellSlider.Label>
          <CellSlider.Value />
          <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
        </CellSlider>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
