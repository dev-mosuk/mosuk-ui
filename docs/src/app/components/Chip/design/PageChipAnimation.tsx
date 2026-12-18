'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipAnimationConstants } from '@/app/components/Chip/constants/PageChipAnimation.constant';
import classNames from 'classnames';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageChipAnimationPreview />
        <PageChipAnimationCode />
      </Demo>
    </Section>
  );
}

function PageChipAnimationPreview() {
  // 0. Данные
  const animations = PageChipAnimationConstants;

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
          animation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {animations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Chip size={6} animation={item.animation}>
                  {item.animation}
                </Chip>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.animation}
                </Typography>
              </div>
            </li>

            {index !== animations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageChipAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip animation='none'>none</Chip>
      <Chip animation='shimmer'>shimmer</Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
