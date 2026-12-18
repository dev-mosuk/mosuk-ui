'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSliderCellSizeConstants } from '@/app/components/SliderCell/constants/PageSliderCellSize.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { CellSlider } from '@mosuk/ui/components/SliderCell';
import { Fragment } from 'react/jsx-runtime';

export default function PageSliderCellSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageSliderCellSizePreview />
        <PageSliderCellSizeCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellSizePreview() {
  // 0. Данные
  const sizes = PageSliderCellSizeConstants;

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
              <div className={classNames('w-full', 'max-w-md')}>
                <CellSlider defaultValue={55} size={item.size}>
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

function PageSliderCellSizeCode() {
  // 0. Данные
  const code = `
const sizes = [7, 9, 11] as const;

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <CellSlider key={index} defaultValue={55} size={size}>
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
