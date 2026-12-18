'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSeparatorVertical() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='vertical' className='scroll-mt-14'>Vertical</Typography>

      <Demo>
        <PageSeparatorVerticalPreview />
        <PageSeparatorVerticalCode />
      </Demo>
    </Section>
  );
}

const SEGMENTS = ['Профиль', 'Настройки', 'Выход'] as const;

function PageSeparatorVerticalPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div className={classNames('flex items-center', 'h-10', 'gap-3', 'px-1')}>
        {SEGMENTS.map((item, index) => (
          <div key={index} className={classNames('flex items-center', 'gap-3')}>
            {index > 0 && (
              <Separator
                orientation='vertical'
                variant='secondary'
                className={classNames('h-5')}
              />
            )}
            <span className={classNames('text-sm', 'font-light')}>{item}</span>
          </div>
        ))}
      </div>
    </Demo.Preview>
  );
}

function PageSeparatorVerticalCode() {
  // 0. Данные
  const code = `
const segments = ['Профиль', 'Настройки', 'Выход'] as const;

export default function Example() {
  return (
    <div className={classNames('flex items-center', 'h-10', 'gap-3')}>
      {segments.map((item, index) => (
        <div key={index} className={classNames('flex items-center', 'gap-3')}>
          {index > 0 && (
            <Separator
              orientation='vertical'
              variant='secondary'
              className={classNames('h-5')}
            />
          )}
          <span className={classNames('text-sm', 'font-light')}>{item}</span>
        </div>
      ))}
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
