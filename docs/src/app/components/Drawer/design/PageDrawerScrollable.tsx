'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Drawer } from '@mosuk/ui/components/Drawer';

export default function PageDrawerScrollable() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='scrollable' className='scroll-mt-14'>Scrollable Content</Typography>

      <Demo>
        <PageDrawerScrollablePreview />
        <PageDrawerScrollableCode />
      </Demo>
    </Section>
  );
}

function PageDrawerScrollablePreview() {
  // 0. Данные
  const lines = Array.from({ length: 16 }, (_, index) => index);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Drawer direction='right'>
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
          Длинный контент
        </Drawer.Open>

        <Drawer.Viewport>
          <Drawer.Viewport.Backdrop />
          <Drawer.Viewport.Popup>
            <Drawer.Viewport.Popup.Handle />
            <Drawer.Viewport.Popup.Header>
              <span className={classNames('text-sm', 'font-medium')}>
                Список
              </span>
            </Drawer.Viewport.Popup.Header>
            <Drawer.Viewport.Popup.Body
              className={classNames('flex flex-col', 'gap-2')}
            >
              {lines.map((_, index) => (
                <p
                  key={index}
                  className={classNames(
                    'm-0',
                    'text-sm',
                    'font-light',
                    'leading-relaxed',
                  )}
                >
                  Строка {index + 1}. Header и Footer остаются на месте,
                  скроллится Body.
                </p>
              ))}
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

function PageDrawerScrollableCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const lines = Array.from({ length: 16 }, (_, index) => index);

  return (
    <Drawer direction='right'>
      <Drawer.Open
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        Длинный контент
      </Drawer.Open>

      <Drawer.Viewport>
        <Drawer.Viewport.Backdrop />
        <Drawer.Viewport.Popup>
          <Drawer.Viewport.Popup.Handle />
          <Drawer.Viewport.Popup.Header>
            <span className={classNames('text-sm', 'font-medium')}>
              Список
            </span>
          </Drawer.Viewport.Popup.Header>
          <Drawer.Viewport.Popup.Body
            className={classNames('flex flex-col', 'gap-2')}
          >
            {lines.map((_, index) => (
              <p
                key={index}
                className={classNames('m-0', 'text-sm', 'font-light')}
              >
                Строка {index + 1}. Header и Footer остаются на месте,
                скроллится Body.
              </p>
            ))}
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
