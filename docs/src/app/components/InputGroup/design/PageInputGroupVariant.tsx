'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupVariantConstants } from '@/app/components/InputGroup/constants/PageInputGroupVariant.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variant</Typography>

      <Demo>
        <PageInputGroupVariantPreview />
        <PageInputGroupVariantCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupVariantPreview() {
  // 0. Данные
  const variants = PageInputGroupVariantConstants;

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
                <InputGroup
                  size={9}
                  variant={item.variant}
                  className={classNames('w-64')}
                >
                  <InputGroup.Prefix>₽</InputGroup.Prefix>
                  <Input placeholder={item.variant} />
                </InputGroup>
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

function PageInputGroupVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputGroup size={9} variant='primary'>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input placeholder='primary' />
      </InputGroup>
      <InputGroup size={9} variant='secondary'>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input placeholder='secondary' />
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input placeholder='outline' />
      </InputGroup>
      <InputGroup size={9} variant='ghost'>
        <InputGroup.Prefix>₽</InputGroup.Prefix>
        <Input placeholder='ghost' />
      </InputGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
