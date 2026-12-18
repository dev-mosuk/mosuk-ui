'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarPressConstants } from '@/app/components/Avatar/constants/PageAvatarPress.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>Press</Typography>

      <Demo>
        <PageAvatarPressPreview />
        <PageAvatarPressCode />
      </Demo>
    </Section>
  );
}

function PageAvatarPressPreview() {
  // 0. Данные
  const presses = PageAvatarPressConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          press
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {presses.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Avatar
                  as='button'
                  type='button'
                  size={12}
                  variant='secondary'
                  press={item.press}
                  className={classNames('cursor-pointer')}
                >
                  <Avatar.Fallback>МК</Avatar.Fallback>
                </Avatar>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.press}
                </Typography>
              </div>
            </li>

            {index !== presses.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Avatar
      as='button'
      type='button'
      size={12}
      press='scale'
      className={classNames('cursor-pointer')}
    >
      <Avatar.Fallback>МК</Avatar.Fallback>
    </Avatar>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
