'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Drawer } from '@mosuk/ui/components/Drawer';

export default function PageDrawerHandle() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='handle' className='scroll-mt-14'>Handle</Typography>

      <Demo>
        <PageDrawerHandlePreview />
        <PageDrawerHandleCode />
      </Demo>
    </Section>
  );
}

function PageDrawerHandlePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Drawer direction='bottom'>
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
          С ручкой
        </Drawer.Open>

        <Drawer.Viewport>
          <Drawer.Viewport.Backdrop />
          <Drawer.Viewport.Popup>
            <Drawer.Viewport.Popup.Handle />
            <Drawer.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Потяните за ручку
              </span>
            </Drawer.Viewport.Popup.Header>
            <Drawer.Viewport.Popup.Body>
              <span className={classNames('text-sm', 'text-gray-500')}>
                Handle показывает зону свайпа для закрытия панели.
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

function PageDrawerHandleCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Drawer direction='bottom'>
      <Drawer.Open
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        С ручкой
      </Drawer.Open>

      <Drawer.Viewport>
        <Drawer.Viewport.Backdrop />
        <Drawer.Viewport.Popup>
          <Drawer.Viewport.Popup.Handle />
          <Drawer.Viewport.Popup.Header>
            <span className={classNames('text-sm', 'font-medium')}>
              Потяните за ручку
            </span>
          </Drawer.Viewport.Popup.Header>
          <Drawer.Viewport.Popup.Body>
            <span className={classNames('text-sm', 'text-gray-500')}>
              Handle показывает зону свайпа для закрытия панели.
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
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
