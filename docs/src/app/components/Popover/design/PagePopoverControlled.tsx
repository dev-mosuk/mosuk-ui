'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChevronDown } from 'lucide-react';
import { Popover } from '@mosuk/ui/components/Popover';
import { useState } from 'react';

export default function PagePopoverControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PagePopoverControlledPreview />
        <PagePopoverControlledCode />
      </Demo>
    </Section>
  );
}

const SORT_ITEMS = ['По дате', 'По имени', 'По статусу'] as const;

function PagePopoverControlledPreview() {
  // 0. Состояние
  const [isOpen, setIsOpen] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
        <Popover.Open
          className={classNames(
            'group/button',
            'button-8',
            'flex items-center',
            'gap-2',
            'action-fill-primary-500',
            'cursor-pointer',
            'duration-200',
            'hover:action-fill-primary-600',
          )}
        >
          <span className={classNames('text-white', 'font-light')}>
            Сортировка
          </span>
          <ChevronDown strokeWidth={1.5} className={classNames('text-white')} />
        </Popover.Open>

        <Popover.Overview align='end' sideOffset={8}>
          <Popover.Overview.Popup
            variant='primary'
            className={classNames('flex flex-col', 'w-44', 'gap-1', 'p-2')}
          >
            {SORT_ITEMS.map((item, index) => (
              <button
                key={index}
                type='button'
                onClick={() => setIsOpen(false)}
                className={classNames(
                  'w-full',
                  'button-8',
                  'flex items-center',
                  'px-2',
                  'text-left',
                  'cursor-pointer',
                  'duration-200',
                  'hover:action-fill-gray-100',
                )}
              >
                <span className={classNames('text-sm', 'font-light')}>
                  {item}
                </span>
              </button>
            ))}
          </Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>
    </Demo.Preview>
  );
}

function PagePopoverControlledCode() {
  // 0. Данные
  const code = `
const items = ['По дате', 'По имени', 'По статусу'] as const;

export default function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
      <Popover.Open
        className={classNames(
          'group/button',
          'button-8',
          'flex items-center',
          'gap-2',
          'action-fill-primary-500',
          'cursor-pointer',
          'duration-200',
          'hover:action-fill-primary-600',
        )}
      >
        <span className={classNames('text-white', 'font-light')}>
          Сортировка
        </span>
        <ChevronDown strokeWidth={1.5} className={classNames('text-white')} />
      </Popover.Open>

      <Popover.Overview align='end' sideOffset={8}>
        <Popover.Overview.Popup
          variant='primary'
          className={classNames('flex flex-col', 'w-44', 'gap-1', 'p-2')}
        >
          {items.map((item, index) => (
            <button
              key={index}
              type='button'
              onClick={() => setIsOpen(false)}
              className={classNames(
                'w-full',
                'button-8',
                'flex items-center',
                'px-2',
                'text-left',
                'cursor-pointer',
                'duration-200',
                'hover:action-fill-gray-100',
              )}
            >
              <span className={classNames('text-sm', 'font-light')}>
                {item}
              </span>
            </button>
          ))}
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
