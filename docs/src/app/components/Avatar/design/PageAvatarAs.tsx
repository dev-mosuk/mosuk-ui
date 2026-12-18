'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarAsConstants } from '@/app/components/Avatar/constants/PageAvatarAs.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageAvatarAsPreview />
        <PageAvatarAsCode />
      </Demo>
    </Section>
  );
}

function PageAvatarAsPreview() {
  // 0. Данные
  const variants = PageAvatarAsConstants;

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
          Тег
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Avatar
                  as={item.as as any}
                  size={12}
                  press={item.as === 'div' ? 'none' : 'scale'}
                  className={classNames(item.as !== 'div' && 'cursor-pointer')}
                  {...(item.as === 'a' ? { href: '#' } : {})}
                  {...(item.as === 'button' ? { type: 'button' } : {})}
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
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Avatar size={12}>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar
        as='button'
        type='button'
        size={12}
        press='scale'
        className={classNames('cursor-pointer')}
      >
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar
        as='a'
        href='#'
        size={12}
        press='scale'
        className={classNames('cursor-pointer')}
      >
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
