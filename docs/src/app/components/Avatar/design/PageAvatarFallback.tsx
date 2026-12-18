'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarFallbackConstants } from '@/app/components/Avatar/constants/PageAvatarFallback.constant';
import classNames from 'classnames';
import { User } from 'lucide-react';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarFallback() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='fallback' className='scroll-mt-14'>Fallback Content</Typography>

      <Demo>
        <PageAvatarFallbackPreview />
        <PageAvatarFallbackCode />
      </Demo>
    </Section>
  );
}

function PageAvatarFallbackPreview() {
  // 0. Данные
  const modes = PageAvatarFallbackConstants;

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
          Fallback
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                {item.mode === 'fallback' && (
                  <Avatar size={12}>
                    <Avatar.Fallback>{item.initials}</Avatar.Fallback>
                  </Avatar>
                )}

                {item.mode === 'broken' && (
                  <Avatar size={12}>
                    <Avatar.View src='/broken-avatar.jpg' alt='User' />
                    <Avatar.Fallback>{item.initials}</Avatar.Fallback>
                  </Avatar>
                )}

                {item.mode === 'delay' && (
                  <Avatar size={12}>
                    <Avatar.Fallback delayMs={600}>
                      <User strokeWidth={2} />
                    </Avatar.Fallback>
                  </Avatar>
                )}
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.name}
                </Typography>
              </div>
            </li>

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarFallbackCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Avatar size={12}>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar size={12}>
        <Avatar.View src='/broken-avatar.jpg' alt='User' />
        <Avatar.Fallback>??</Avatar.Fallback>
      </Avatar>

      <Avatar size={12}>
        <Avatar.Fallback delayMs={600}>
          <User strokeWidth={2} />
        </Avatar.Fallback>
      </Avatar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
