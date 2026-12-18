'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { Button } from '@mosuk/ui/components/Button';

export default function PageMainTreeShake() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='tree-shake' className='scroll-mt-14'>Tree-shaking</Typography>

        <Typography variant='tertiary' type='p2'>
          У пакета нет JS-входа вида import из корня @mosuk/ui. Корень отдаёт
          только стили. Каждый контрол импортируется своим путём, например{' '}
          <Link
            href='/components/button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>{' '}
          из @mosuk/ui/components/button В бандл попадает только то, что вы
          вызвали. Как поставить пакет - в{' '}
          <Link
            href='/overview/quick-start'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            быстром старте
          </Link>
          .
        </Typography>
      </Article>

      <Demo>
        <PageMainTreeShakePreview />
        <PageMainTreeShakeCode />
      </Demo>
    </Section>
  );
}

function PageMainTreeShakePreview() {
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Button
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-primary-500',
          'duration-200',
          'hover:action-fill-primary-600',
        )}
      >
        <span
          className={classNames(
            'text-white',
            'font-light',
            'duration-200',
            'group-hover/button:text-white',
          )}
        >
          Button
        </span>
      </Button>
    </Demo.Preview>
  );
}

function PageMainTreeShakeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Button
      className={classNames(
        'button-8',
        'action-fill-primary-500',
      )}
    >
      <span className={classNames('text-white')}>Button</span>
    </Button>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
