'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PagePopoverVariantConstants } from '@/app/components/Popover/constants/PagePopoverVariant.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Popover } from '@mosuk/ui/components/Popover';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PagePopoverVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PagePopoverVariantPreview />
        <PagePopoverVariantCode />
      </Demo>
    </Section>
  );
}

function PagePopoverVariantPreview() {
  // 0. Данные
  const variants = PagePopoverVariantConstants;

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
                <Popover>
                  <Popover.Open as={Button} variant='secondary' size={8}>
                    Open
                  </Popover.Open>

                  <Popover.Overview align='start' sideOffset={8}>
                    <Popover.Overview.Popup
                      variant={item.variant}
                      className={classNames(
                        'flex flex-col',
                        'w-40',
                        'gap-1',
                        'p-2',
                      )}
                    >
                      <span className={classNames('px-2 py-1', 'text-sm')}>
                        {item.variant}
                      </span>
                    </Popover.Overview.Popup>
                  </Popover.Overview>
                </Popover>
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

function PagePopoverVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Popover key={index}>
          <Popover.Open as={Button} variant='secondary' size={8}>
            Open
          </Popover.Open>

          <Popover.Overview align='start' sideOffset={8}>
            <Popover.Overview.Popup
              variant={variant}
              className={classNames('flex flex-col', 'w-40', 'gap-1', 'p-2')}
            >
              <span className={classNames('px-2 py-1', 'text-sm')}>
                {variant}
              </span>
            </Popover.Overview.Popup>
          </Popover.Overview>
        </Popover>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
