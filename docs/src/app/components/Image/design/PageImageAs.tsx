'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageAsConstants } from '@/app/components/Image/constants/PageImageAs.constant';
import { PageImageImageConstants } from '@/app/components/Image/constants/PageImageImage.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        Полиморфность
      </Typography>

      <Demo>
        <PageImageAsPreview />
        <PageImageAsCode />
      </Demo>
    </Section>
  );
}

function PageImageAsPreview() {
  const variants = PageImageAsConstants;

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
                <Image
                  as={item.as as any}
                  size={32}
                  press={item.as === 'div' ? 'none' : 'scale'}
                  className={classNames(item.as !== 'div' && 'cursor-pointer')}
                  {...(item.as === 'a' ? { href: '#' } : {})}
                  {...(item.as === 'button' ? { type: 'button' } : {})}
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

function PageImageAsCode() {
  const code = `
export function Example() {
  return (
    <>
      <Image as='div' size={32}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>

      <Image as='button' size={32}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>

      <Image as='a' href='#' size={32}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>
    </>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
