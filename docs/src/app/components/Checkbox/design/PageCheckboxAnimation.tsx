'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCheckboxAnimationConstants } from '@/app/components/Checkbox/constants/PageCheckboxAnimation.constant';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCheckboxAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>Animation</Typography>

      <Demo>
        <PageCheckboxAnimationPreview />
        <PageCheckboxAnimationCode />
      </Demo>
    </Section>
  );
}

function PageCheckboxAnimationPreview() {
  // 0. Данные
  const animations = PageCheckboxAnimationConstants;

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
          animation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {animations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Checkbox
                  animation={item.animation}
                  defaultSelected
                  aria-label={item.animation}
                >
                  <Checkbox.Indicator>
                    <Check strokeWidth={3} />
                  </Checkbox.Indicator>
                </Checkbox>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.animation}
                </Typography>
              </div>
            </li>

            {index !== animations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageCheckboxAnimationCode() {
  // 0. Данные
  const code = `
const animations = ['opacity', 'scale'] as const;

export function Example() {
  return (
    <>
      {animations.map((animation, index) => (
        <Checkbox
          key={index}
          animation={animation}
          defaultSelected
          aria-label={animation}
        >
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
