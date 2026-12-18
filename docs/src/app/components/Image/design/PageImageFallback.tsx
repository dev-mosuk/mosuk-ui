'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageFallbackConstants } from '@/app/components/Image/constants/PageImageFallback.constant';
import classNames from 'classnames';
import { ImageIcon } from 'lucide-react';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageFallback() {
  return (
    <Section>
      <Typography type='h4' id='fallback' className='scroll-mt-14'>
        Fallback Content
      </Typography>

      <Demo>
        <PageImageFallbackPreview />
        <PageImageFallbackCode />
      </Demo>
    </Section>
  );
}

function PageImageFallbackPreview() {
  const modes = PageImageFallbackConstants;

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
                  <Image size={32}>
                    <Image.Fallback>{item.label}</Image.Fallback>
                  </Image>
                )}

                {item.mode === 'broken' && (
                  <Image size={32}>
                    <Image.Loader />
                    <Image.View src='/broken-image.jpg' alt='Логотип' />
                    <Image.Fallback>{item.label}</Image.Fallback>
                  </Image>
                )}

                {item.mode === 'delay' && (
                  <Image size={32}>
                    <Image.Fallback delayMs={600}>
                      <ImageIcon strokeWidth={2} />
                    </Image.Fallback>
                  </Image>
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

function PageImageFallbackCode() {
  const code = `
export function Example() {
  return (
    <>
      <Image size={32}>
        <Image.Fallback>IMG</Image.Fallback>
      </Image>

      <Image size={32}>
        <Image.Loader />
                  <Image.View src='/broken-image.jpg' alt='Логотип' />
        <Image.Fallback>??</Image.Fallback>
      </Image>

      <Image size={32}>
        <Image.Fallback delayMs={600}>
          <ImageIcon strokeWidth={2} />
        </Image.Fallback>
      </Image>
    </>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
