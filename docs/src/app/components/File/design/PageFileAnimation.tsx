'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileAnimationConstants } from '@/app/components/File/constants/PageFileAnimation.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageFileAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageFileAnimationPreview />
        <PageFileAnimationCode />
      </Demo>
    </Section>
  );
}

function PageFileAnimationPreview() {
  // 0. Данные
  const animations = PageFileAnimationConstants;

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
                <File
                  size={12}
                  variant='secondary'
                  animation={item.animation}
                  name='report.pdf'
                  extension='pdf'
                >
                  <File.Fallback>
                    <File.Icon />
                  </File.Fallback>
                </File>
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

function PageFileAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <File size={12} animation='none' name='a.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={12} animation='shimmer' name='b.pdf' extension='pdf'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
