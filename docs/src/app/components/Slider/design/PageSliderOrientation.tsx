'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSliderOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>Orientation</Typography>

      <Demo>
        <PageSliderOrientationPreview />
        <PageSliderOrientationCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'horizontal', orientation: 'horizontal' as const },
  { label: 'vertical', orientation: 'vertical' as const },
] as const;

function PageSliderOrientationPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          orientation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div
                className={classNames(
                  'w-full',
                  'max-w-md',
                  item.orientation === 'vertical' && 'h-48',
                )}
              >
                <Slider
                  defaultValue={40}
                  orientation={item.orientation}
                  className={classNames(
                    item.orientation === 'horizontal' ? 'w-full' : 'h-full',
                  )}
                >
                  <Slider.Value />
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
                  {item.label}
                </Typography>
              </div>
            </li>

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSliderOrientationCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Slider defaultValue={40} orientation='horizontal' className={classNames('w-64')}>
        <Slider.Value />
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>

      <div className={classNames('h-48')}>
        <Slider
          defaultValue={40}
          orientation='vertical'
          className={classNames('h-full')}
        >
          <Slider.Value />
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider>
      </div>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
