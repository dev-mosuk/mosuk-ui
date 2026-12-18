'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCheckboxVariantConstants } from '@/app/components/Checkbox/constants/PageCheckboxVariant.constant';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCheckboxVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageCheckboxVariantPreview />
        <PageCheckboxVariantCode />
      </Demo>
    </Section>
  );
}

function PageCheckboxVariantPreview() {
  // 0. Данные
  const variants = PageCheckboxVariantConstants;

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
                <Checkbox
                  variant={item.variant}
                  defaultSelected
                  aria-label={item.variant}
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

function PageCheckboxVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'outline'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Checkbox
          key={index}
          variant={variant}
          defaultSelected
          aria-label={variant}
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
