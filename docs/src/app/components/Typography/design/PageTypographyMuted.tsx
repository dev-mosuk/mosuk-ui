'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageTypographyMuted() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='muted' className='scroll-mt-14'>Muted</Typography>

      <Demo>
        <PageTypographyMutedPreview />
        <PageTypographyMutedCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'обычный', isMuted: false },
  { label: 'isMuted', isMuted: true },
] as const;

function PageTypographyMutedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          isMuted
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Typography type='p2' isMuted={item.isMuted}>
                  Almost before we knew it, we had left the ground.
                </Typography>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.label}
                </Typography>
              </div>
            </li>

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTypographyMutedCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Typography type='p2'>
        Almost before we knew it, we had left the ground.
      </Typography>
      <Typography type='p2' isMuted>
        Almost before we knew it, we had left the ground.
      </Typography>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
