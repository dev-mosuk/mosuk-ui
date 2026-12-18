'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import { PageAvatarSizeConstants } from '@/app/components/Avatar/constants/PageAvatarSize.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageAvatarSizePreview />
        <PageAvatarSizeCode />
      </Demo>
    </Section>
  );
}

function PageAvatarSizePreview() {
  // 0. Данные
  const sizes = PageAvatarSizeConstants;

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
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Avatar size={item.size}>
                  <Avatar.View
                    src={PageAvatarImageConstants}
                    alt='User'
                  />
                  <Avatar.Fallback>МК</Avatar.Fallback>
                </Avatar>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Avatar size={8}>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar size={10}>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar size={14}>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
