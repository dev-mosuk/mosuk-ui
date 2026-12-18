'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCheckboxSizeConstants } from '@/app/components/Checkbox/constants/PageCheckboxSize.constant';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCheckboxSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageCheckboxSizePreview />
        <PageCheckboxSizeCode />
      </Demo>
    </Section>
  );
}

function PageCheckboxSizePreview() {
  // 0. Данные
  const sizes = PageCheckboxSizeConstants;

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
              <div className={classNames('w-full')}>
                <Checkbox
                  size={item.size}
                  defaultSelected
                  aria-label={`size ${item.size}`}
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

function PageCheckboxSizeCode() {
  // 0. Данные
  const code = `
const sizes = [3, 4, 5] as const;

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <Checkbox
          key={index}
          size={size}
          defaultSelected
          aria-label={\`size \${size}\`}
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
