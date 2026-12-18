'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputOtpLengthConstants } from '@/app/components/InputOtp/constants/PageInputOtpLength.constant';
import classNames from 'classnames';
import { InputOtp } from '@mosuk/ui/components/InputOtp';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputOtpLength() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='length' className='scroll-mt-14'>
        Length
      </Typography>

      <Demo>
        <PageInputOtpLengthPreview />
        <PageInputOtpLengthCode />
      </Demo>
    </Section>
  );
}

function PageInputOtpLengthPreview() {
  // 0. Данные
  const lengths = PageInputOtpLengthConstants;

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
          length
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {lengths.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputOtp length={item.length} size={9} variant='outline'>
                  {Array.from({ length: item.length }, (_, cellIndex) => (
                    <InputOtp.Input key={cellIndex} />
                  ))}
                </InputOtp>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`length={${item.length}}`}
                </Typography>
              </div>
            </li>

            {index !== lengths.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputOtpLengthCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputOtp length={4} size={9} variant='outline'>
        {Array.from({ length: 4 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
      <InputOtp length={6} size={9} variant='outline'>
        {Array.from({ length: 6 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
