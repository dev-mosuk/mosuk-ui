'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonGroupVariantConstants } from '@/app/components/ButtonGroup/constants/PageButtonGroupVariant.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonGroupVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variant</Typography>

      <Demo>
        <PageButtonGroupVariantPreview />
        <PageButtonGroupVariantCode />
      </Demo>
    </Section>
  );
}

function PageButtonGroupVariantPreview() {
  // 0. Данные
  const variants = PageButtonGroupVariantConstants;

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
                <ButtonGroup variant={item.variant} size={8}>
                  <Button>Слева</Button>
                  <ButtonGroup.Separator />
                  <Button>Справа</Button>
                </ButtonGroup>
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

function PageButtonGroupVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <ButtonGroup variant='primary' size={8}>
        <Button>Слева</Button>
        <ButtonGroup.Separator />
        <Button>Справа</Button>
      </ButtonGroup>

      <ButtonGroup variant='secondary' size={8}>
        <Button>Слева</Button>
        <ButtonGroup.Separator />
        <Button>Справа</Button>
      </ButtonGroup>

      <ButtonGroup variant='outline' size={8}>
        <Button>Слева</Button>
        <ButtonGroup.Separator />
        <Button>Справа</Button>
      </ButtonGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
