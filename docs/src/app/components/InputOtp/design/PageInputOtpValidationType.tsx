'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputOtpValidationTypeConstants } from '@/app/components/InputOtp/constants/PageInputOtpValidationType.constant';
import classNames from 'classnames';
import { InputOtp } from '@mosuk/ui/components/InputOtp';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputOtpValidationType() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='validation-type' className='scroll-mt-14'>
        ValidationType
      </Typography>

      <Demo>
        <PageInputOtpValidationTypePreview />
        <PageInputOtpValidationTypeCode />
      </Demo>
    </Section>
  );
}

function PageInputOtpValidationTypePreview() {
  // 0. Данные
  const types = PageInputOtpValidationTypeConstants;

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
          validationType
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {types.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputOtp
                  length={4}
                  size={9}
                  variant='outline'
                  validationType={item.validationType}
                >
                  {Array.from({ length: 4 }, (_, cellIndex) => (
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
                  {item.validationType}
                </Typography>
              </div>
            </li>

            {index !== types.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputOtpValidationTypeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputOtp length={4} size={9} variant='outline' validationType='numeric'>
        {Array.from({ length: 4 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
      <InputOtp length={4} size={9} variant='outline' validationType='alpha'>
        {Array.from({ length: 4 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
      <InputOtp
        length={4}
        size={9}
        variant='outline'
        validationType='alphanumeric'
      >
        {Array.from({ length: 4 }, (_, index) => (
          <InputOtp.Input key={index} />
        ))}
      </InputOtp>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
