'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSliderSizeConstants } from '@/app/components/Slider/constants/PageSliderSize.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Slider } from '@mosuk/ui/components/Slider';
import { Fragment } from 'react/jsx-runtime';

export default function PageSliderSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageSliderSizePreview />
        <PageSliderSizeCode />
      </Demo>
    </Section>
  );
}

function PageSliderSizePreview() {
  // 0. Данные
  const sizes = PageSliderSizeConstants;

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
                <Slider defaultValue={40} size={item.size}>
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

function PageSliderSizeCode() {
  // 0. Данные
  const code = `
const sizes = [3, 5, 7] as const;

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <Slider key={index} defaultValue={40} size={size}>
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
