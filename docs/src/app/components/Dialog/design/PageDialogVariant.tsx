'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageDialogVariantConstants } from '@/app/components/Dialog/constants/PageDialogVariant.constant';
import classNames from 'classnames';
import { Dialog } from '@mosuk/ui/components/Dialog';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageDialogVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageDialogVariantPreview />
        <PageDialogVariantCode />
      </Demo>
    </Section>
  );
}

function PageDialogVariantPreview() {
  // 0. Данные
  const variants = PageDialogVariantConstants;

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
                <Dialog>
                  <Dialog.Open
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
                  </Dialog.Open>

                  <Dialog.Viewport>
                    <Dialog.Viewport.Backdrop />
                    <Dialog.Viewport.Popup variant={item.variant}>
                      <Dialog.Viewport.Popup.Header>
                        <span className={classNames('text-sm', 'font-medium')}>
                          {item.variant}
                        </span>
                      </Dialog.Viewport.Popup.Header>
                      <Dialog.Viewport.Popup.Body>
                        <span
                          className={classNames('text-sm', 'text-gray-500')}
                        >
                          Поверхность Popup.
                        </span>
                      </Dialog.Viewport.Popup.Body>
                      <Dialog.Viewport.Popup.Footer>
                        <Dialog.Close
                          className={classNames(
                            'button-8',
                            'px-3',
                            'action-fill-gray-100',
                            'cursor-pointer',
                          )}
                        >
                          Закрыть
                        </Dialog.Close>
                      </Dialog.Viewport.Popup.Footer>
                    </Dialog.Viewport.Popup>
                  </Dialog.Viewport>
                </Dialog>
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

function PageDialogVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Dialog key={index}>
          <Dialog.Open
            className={classNames(
              'button-8',
              'px-3',
              'border border-gray-200',
              'cursor-pointer',
            )}
          >
            Open
          </Dialog.Open>

          <Dialog.Viewport>
            <Dialog.Viewport.Backdrop />
            <Dialog.Viewport.Popup variant={variant}>
              <Dialog.Viewport.Popup.Header>
                <span className={classNames('text-sm', 'font-medium')}>
                  {variant}
                </span>
              </Dialog.Viewport.Popup.Header>
              <Dialog.Viewport.Popup.Body>
                <span className={classNames('text-sm', 'text-gray-500')}>
                  Поверхность Popup.
                </span>
              </Dialog.Viewport.Popup.Body>
              <Dialog.Viewport.Popup.Footer>
                <Dialog.Close
                  className={classNames(
                    'button-8',
                    'px-3',
                    'action-fill-gray-100',
                    'cursor-pointer',
                  )}
                >
                  Закрыть
                </Dialog.Close>
              </Dialog.Viewport.Popup.Footer>
            </Dialog.Viewport.Popup>
          </Dialog.Viewport>
        </Dialog>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
