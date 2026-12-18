'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageAnimationConstants } from '@/app/components/Image/constants/PageImageAnimation.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageImageAnimationPreview />
        <PageImageAnimationCode />
      </Demo>
    </Section>
  );
}

function PageImageAnimationPreview() {
  const animations = PageImageAnimationConstants;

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
                <Image
                  size={32}
                  variant='secondary'
                  animation={item.animation}
                >
                  <Image.Loader />
                  <Image.View src={null} alt='' />
                </Image>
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

function PageImageAnimationCode() {
  const code = `
export function Example() {
  return (
    <>
      <Image size={32} animation='none'>
        <Image.Loader />
                  <Image.View src={null} alt='' />
      </Image>

      <Image size={32} animation='shimmer'>
        <Image.Loader />
                  <Image.View src={null} alt='' />
      </Image>
    </>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
