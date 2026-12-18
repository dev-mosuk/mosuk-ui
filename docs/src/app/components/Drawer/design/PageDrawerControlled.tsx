'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Drawer } from '@mosuk/ui/components/Drawer';
import { useState } from 'react';

export default function PageDrawerControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageDrawerControlledPreview />
        <PageDrawerControlledCode />
      </Demo>
    </Section>
  );
}

function PageDrawerControlledPreview() {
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

      <Drawer
        direction='right'
        isOpen={isOpen}
        onOpenChange={(open) => setIsOpen(open)}
      >
        <Drawer.Open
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
        </Drawer.Open>

        <Drawer.Viewport>
          <Drawer.Viewport.Backdrop />
          <Drawer.Viewport.Popup>
            <Drawer.Viewport.Popup.Handle />
            <Drawer.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Controlled
              </span>
            </Drawer.Viewport.Popup.Header>
            <Drawer.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                isOpen и onOpenChange управляют панелью снаружи.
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
    </Demo.Preview>
  );
}

function PageDrawerControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type='button' onClick={() => setIsOpen(true)}>
        Открыть снаружи
      </button>

      <Drawer
        direction='right'
        isOpen={isOpen}
        onOpenChange={(open) => setIsOpen(open)}
      >
        <Drawer.Open
          className={classNames(
            'button-8',
            'px-3',
            'action-fill-primary-500',
            'text-white',
            'cursor-pointer',
          )}
        >
          Триггер
        </Drawer.Open>

        <Drawer.Viewport>
          <Drawer.Viewport.Backdrop />
          <Drawer.Viewport.Popup>
            <Drawer.Viewport.Popup.Handle />
            <Drawer.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Controlled
              </span>
            </Drawer.Viewport.Popup.Header>
            <Drawer.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                isOpen и onOpenChange управляют панелью снаружи.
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
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
