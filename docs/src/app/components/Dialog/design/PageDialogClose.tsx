'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { X } from 'lucide-react';
import { Dialog } from '@mosuk/ui/components/Dialog';

export default function PageDialogClose() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='close' className='scroll-mt-14'>Close</Typography>

      <Demo>
        <PageDialogClosePreview />
        <PageDialogCloseCode />
      </Demo>
    </Section>
  );
}

function PageDialogClosePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Dialog>
        <Dialog.Open
          className={classNames(
            'button-8',
            'px-3',
            'action-fill-primary-500',
            'text-white',
            'cursor-pointer',
            'duration-200',
            'hover:action-fill-primary-600',
          )}
        >
          Открыть
        </Dialog.Open>

        <Dialog.Viewport>
          <Dialog.Viewport.Backdrop />
          <Dialog.Viewport.Popup>
            <Dialog.Viewport.Popup.Header
              className={classNames(
                'flex items-center justify-between',
                'gap-3',
              )}
            >
              <span className={classNames('text-sm', 'font-medium')}>
                Закрытие
              </span>
              <Dialog.Close
                className={classNames(
                  'group/button',
                  'icon-8',
                  'flex items-center justify-center',
                  'action-fill-gray-100',
                  'cursor-pointer',
                  'duration-200',
                  'hover:action-fill-primary-100',
                )}
              >
                <X
                  strokeWidth={1.5}
                  className={classNames(
                    'text-gray-500',
                    'duration-200',
                    'group-hover/button:text-primary-500',
                  )}
                />
              </Dialog.Close>
            </Dialog.Viewport.Popup.Header>

            <Dialog.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                Close в Header и Footer закрывает диалог.
              </span>
            </Dialog.Viewport.Popup.Body>

            <Dialog.Viewport.Popup.Footer
              className={classNames('flex items-center justify-end', 'gap-2')}
            >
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
    </Demo.Preview>
  );
}

function PageDialogCloseCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Dialog>
      <Dialog.Open
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        Открыть
      </Dialog.Open>

      <Dialog.Viewport>
        <Dialog.Viewport.Backdrop />
        <Dialog.Viewport.Popup>
          <Dialog.Viewport.Popup.Header
            className={classNames('flex items-center justify-between', 'gap-3')}
          >
            <span className={classNames('text-sm', 'font-medium')}>
              Закрытие
            </span>
            <Dialog.Close
              className={classNames(
                'icon-8',
                'flex items-center justify-center',
                'action-fill-gray-100',
                'cursor-pointer',
              )}
            >
              <X strokeWidth={1.5} />
            </Dialog.Close>
          </Dialog.Viewport.Popup.Header>

          <Dialog.Viewport.Popup.Body>
            <span className={classNames('text-sm', 'text-gray-500')}>
              Close в Header и Footer закрывает диалог.
            </span>
          </Dialog.Viewport.Popup.Body>

          <Dialog.Viewport.Popup.Footer
            className={classNames('flex items-center justify-end', 'gap-2')}
          >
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
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
