'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageDrawerVariantConstants } from '@/app/components/Drawer/constants/PageDrawerVariant.constant';
import classNames from 'classnames';
import { Drawer } from '@mosuk/ui/components/Drawer';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageDrawerVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageDrawerVariantPreview />
        <PageDrawerVariantCode />
      </Demo>
    </Section>
  );
}

function PageDrawerVariantPreview() {
  // 0. Данные
  const variants = PageDrawerVariantConstants;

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
                <Drawer direction='right'>
                  <Drawer.Open
                    className={classNames(
                      'button-8',
                      'px-3',
                      'border border-gray-200',
                      'cursor-pointer',
                      'duration-200',
                      'hover:action-fill-gray-100',
                    )}
                  >
                    Open
                  </Drawer.Open>

                  <Drawer.Viewport>
                    <Drawer.Viewport.Backdrop />
                    <Drawer.Viewport.Popup variant={item.variant}>
                      <Drawer.Viewport.Popup.Handle />
                      <Drawer.Viewport.Popup.Header>
                        <span className={classNames('text-sm', 'font-medium')}>
                          {item.variant}
                        </span>
                      </Drawer.Viewport.Popup.Header>
                      <Drawer.Viewport.Popup.Body>
                        <span
                          className={classNames('text-sm', 'text-gray-500')}
                        >
                          Поверхность Popup.
                        </span>
                      </Drawer.Viewport.Popup.Body>
                      <Drawer.Viewport.Popup.Footer>
                        <Drawer.Close
                          className={classNames(
                            'button-8',
                            'px-3',
                            'action-fill-gray-100',
                            'cursor-pointer',
                          )}
                        >
                          Закрыть
                        </Drawer.Close>
                      </Drawer.Viewport.Popup.Footer>
                    </Drawer.Viewport.Popup>
                  </Drawer.Viewport>
                </Drawer>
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

function PageDrawerVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Drawer key={index} direction='right'>
          <Drawer.Open
            className={classNames(
              'button-8',
              'px-3',
              'border border-gray-200',
              'cursor-pointer',
            )}
          >
            Open
          </Drawer.Open>

          <Drawer.Viewport>
            <Drawer.Viewport.Backdrop />
            <Drawer.Viewport.Popup variant={variant}>
              <Drawer.Viewport.Popup.Handle />
              <Drawer.Viewport.Popup.Header>
                <span className={classNames('text-sm', 'font-medium')}>
                  {variant}
                </span>
              </Drawer.Viewport.Popup.Header>
              <Drawer.Viewport.Popup.Body>
                <span className={classNames('text-sm', 'text-gray-500')}>
                  Поверхность Popup.
                </span>
              </Drawer.Viewport.Popup.Body>
              <Drawer.Viewport.Popup.Footer>
                <Drawer.Close
                  className={classNames(
                    'button-8',
                    'px-3',
                    'action-fill-gray-100',
                    'cursor-pointer',
                  )}
                >
                  Закрыть
                </Drawer.Close>
              </Drawer.Viewport.Popup.Footer>
            </Drawer.Viewport.Popup>
          </Drawer.Viewport>
        </Drawer>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
