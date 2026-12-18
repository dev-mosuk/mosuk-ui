'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Dialog } from '@mosuk/ui/components/Dialog';
import { useState } from 'react';

export default function PageDialogControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageDialogControlledPreview />
        <PageDialogControlledCode />
      </Demo>
    </Section>
  );
}

function PageDialogControlledPreview() {
  // 0. Состояние
  const [isOpen, setIsOpen] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-wrap items-center justify-center',
        'gap-3',
        'h-48',
      )}
    >
      <button
        type='button'
        onClick={() => setIsOpen(true)}
        className={classNames(
          'button-8',
          'px-3',
          'border border-gray-200',
          'cursor-pointer',
          'duration-200',
          'hover:action-fill-gray-100',
        )}
      >
        Открыть снаружи
      </button>

      <Dialog isOpen={isOpen} onOpenChange={(open) => setIsOpen(open)}>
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
          Триггер
        </Dialog.Open>

        <Dialog.Viewport>
          <Dialog.Viewport.Backdrop />
          <Dialog.Viewport.Popup>
            <Dialog.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Controlled
              </span>
            </Dialog.Viewport.Popup.Header>
            <Dialog.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                isOpen и onOpenChange управляют диалогом снаружи.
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
    </Demo.Preview>
  );
}

function PageDialogControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type='button' onClick={() => setIsOpen(true)}>
        Открыть снаружи
      </button>

      <Dialog isOpen={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <Dialog.Open
          className={classNames(
            'button-8',
            'px-3',
            'action-fill-primary-500',
            'text-white',
            'cursor-pointer',
          )}
        >
          Триггер
        </Dialog.Open>

        <Dialog.Viewport>
          <Dialog.Viewport.Backdrop />
          <Dialog.Viewport.Popup>
            <Dialog.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Controlled
              </span>
            </Dialog.Viewport.Popup.Header>
            <Dialog.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                isOpen и onOpenChange управляют диалогом снаружи.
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
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
