'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarDisabledConstants } from '@/app/components/Avatar/constants/PageAvatarDisabled.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageAvatarDisabledPreview />
        <PageAvatarDisabledCode />
      </Demo>
    </Section>
  );
}

function PageAvatarDisabledPreview() {
  // 0. Данные
  const states = PageAvatarDisabledConstants;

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
          isDisabled
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Avatar size={12} isDisabled={item.isDisabled || undefined}>
                  <Avatar.Fallback>МК</Avatar.Fallback>
                </Avatar>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.isDisabled ? 'true' : 'false'}
                </Typography>
              </div>
            </li>

            {index !== states.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Avatar size={12} isDisabled>
      <Avatar.Fallback>МК</Avatar.Fallback>
    </Avatar>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
