'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageImageConstants } from '@/app/components/Image/constants/PageImageImage.constant';
import { PageImagePressConstants } from '@/app/components/Image/constants/PageImagePress.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImagePress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageImagePressPreview />
        <PageImagePressCode />
      </Demo>
    </Section>
  );
}

function PageImagePressPreview() {
  const presses = PageImagePressConstants;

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
                <Image
                  as='button'
                  type='button'
                  size={32}
                  variant='secondary'
                  press={item.press}
                  className={classNames('cursor-pointer')}
                >
                  <Image.Loader />
                  <Image.View
                    src={PageImageImageConstants}
                    alt='Логотип'
                  />
                </Image>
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

function PageImagePressCode() {
  const code = `
export function Example() {
  return (
    <Image size={32} press='scale'>
      <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
    </Image>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
