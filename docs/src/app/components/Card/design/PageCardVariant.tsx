'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCardVariantConstants } from '@/app/components/Card/constants/PageCardVariant.constant';
import classNames from 'classnames';
import { Card } from '@mosuk/ui/components/Card';

export default function PageCardVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variant</Typography>

      <Demo>
        <PageCardVariantPreview />
        <PageCardVariantCode />
      </Demo>
    </Section>
  );
}

function PageCardVariantPreview() {
  // 0. Данные
  const variants = PageCardVariantConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-wrap items-stretch justify-center gap-4',
        'h-auto min-h-48',
        'py-6',
      )}
    >
      {variants.map((item, index) => (
        <Card key={index} variant={item.variant} className={classNames('w-64')}>
          <Typography type='p1'>
            {item.variant === 'primary' ? 'Default' : item.variant}
          </Typography>

          <Typography type='p3'>{item.description}</Typography>
        </Card>
      ))}
    </Demo.Preview>
  );
}

function PageCardVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Card className={classNames('w-64')}>
        <Typography type="p1">Default</Typography>
        <Typography type="p3">Standard card appearance</Typography>
      </Card>

      <Card variant='secondary' className={classNames('w-64')}>
        <Typography type="p1">secondary</Typography>
        <Typography type="p3">Medium prominence (gray-50)</Typography>
      </Card>

      <Card variant='tertiary' className={classNames('w-64')}>
        <Typography type="p1">tertiary</Typography>
        <Typography type="p3">Higher prominence (gray-100)</Typography>
      </Card>

      <Card variant='outline' className={classNames('w-64')}>
        <Typography type="p1">outline</Typography>
        <Typography type="p3">Border only, no fill</Typography>
      </Card>

      <Card variant='ghost' className={classNames('w-64')}>
        <Typography type="p1">ghost</Typography>
        <Typography type="p3">No bg / border / shadow</Typography>
      </Card>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
