'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarVariantConstants } from '@/app/components/Avatar/constants/PageAvatarVariant.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageAvatarVariantPreview />
        <PageAvatarVariantCode />
      </Demo>
    </Section>
  );
}

function PageAvatarVariantPreview() {
  // 0. Данные
  const variants = PageAvatarVariantConstants;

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
          variant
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
                <Avatar size={12} variant={item.variant}>
                  <Avatar.Fallback>{item.initials}</Avatar.Fallback>
                </Avatar>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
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

function PageAvatarVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Avatar size={12} variant='primary'>
        <Avatar.Fallback>PR</Avatar.Fallback>
      </Avatar>

      <Avatar size={12} variant='secondary'>
        <Avatar.Fallback>SE</Avatar.Fallback>
      </Avatar>

      <Avatar size={12} variant='outline'>
        <Avatar.Fallback>OU</Avatar.Fallback>
      </Avatar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
