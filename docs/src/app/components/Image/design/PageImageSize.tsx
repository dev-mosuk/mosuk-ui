'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageImageConstants } from '@/app/components/Image/constants/PageImageImage.constant';
import { PageImageSizeConstants } from '@/app/components/Image/constants/PageImageSize.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>
        Sizes
      </Typography>

      <Demo>
        <PageImageSizePreview />
        <PageImageSizeCode />
      </Demo>
    </Section>
  );
}

function PageImageSizePreview() {
  // 0. Данные
  const sizes = PageImageSizeConstants;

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
                <Image size={item.size}>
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

function PageImageSizeCode() {
  const code = `
export function Example() {
  return (
    <>
      <Image size={16}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>

      <Image size={32}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>

      <Image size={48}>
        <Image.Loader />
                  <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      </Image>
    </>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
