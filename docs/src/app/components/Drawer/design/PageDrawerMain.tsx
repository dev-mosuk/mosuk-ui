'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { X } from 'lucide-react';
import { Drawer } from '@mosuk/ui/components/Drawer';

type PageDrawerMainProps = {
  code: string;
};

export default function PageDrawerMain(props: PageDrawerMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Drawer</Typography>

      <Demo>
        <PageDrawerMainPreview />
        <PageDrawerMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageDrawerMainPreview() {
  // 0. Рендер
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
          Открыть
        </Drawer.Open>

        <Drawer.Viewport>
          <Drawer.Viewport.Backdrop />

          <Drawer.Viewport.Popup>
            <Drawer.Viewport.Popup.Handle />

            <Drawer.Viewport.Popup.Header
              className={classNames(
                'flex items-center justify-between',
                'gap-3',
              )}
            >
              <span className={classNames('text-sm', 'font-medium')}>
                Панель
              </span>
              <Drawer.Close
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
              </Drawer.Close>
            </Drawer.Viewport.Popup.Header>

            <Drawer.Viewport.Popup.Body>
              <span
                className={classNames(
                  'text-sm',
                  'text-gray-500',
                  'font-light',
                  'leading-relaxed',
                )}
              >
                Фильтры, детали заявки или меню. Свайп за ручку или клик по фону
                закрывает панель.
              </span>
            </Drawer.Viewport.Popup.Body>

            <Drawer.Viewport.Popup.Footer
              className={classNames('flex items-center justify-end', 'gap-2')}
            >
              <Drawer.Close
                className={classNames(
                  'button-8',
                  'px-3',
                  'action-fill-gray-100',
                  'cursor-pointer',
                  'duration-200',
                  'hover:action-fill-gray-200',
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

function PageDrawerMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
