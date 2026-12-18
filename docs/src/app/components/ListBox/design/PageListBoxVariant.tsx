'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageListBoxVariantConstants } from '@/app/components/ListBox/constants/PageListBoxVariant.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageListBoxVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageListBoxVariantPreview />
        <PageListBoxVariantCode />
      </Demo>
    </Section>
  );
}

function PageListBoxVariantPreview() {
  // 0. Данные
  const variants = PageListBoxVariantConstants;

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
              <div className={classNames('w-full', 'max-w-xs')}>
                <ListBox
                  variant={item.variant}
                  defaultSelected={[item.variant]}
                  className={classNames('w-full')}
                >
                  <ListBox.Item id={item.variant} textValue={item.variant}>
                    {item.variant}
                    <ListBox.Item.Indicator />
                  </ListBox.Item>
                </ListBox>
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

function PageListBoxVariantCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <ListBox
      variant='primary'
      defaultSelected={['published']}
      className={classNames('w-64')}
    >
      <ListBox.Item id='draft' textValue='Черновик'>
        Черновик
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='published' textValue='Опубликован'>
        Опубликован
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
