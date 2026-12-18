'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Card } from '@mosuk/ui/components/Card';

type PageCardMainProps = {
  code: string;
};

export default function PageCardMain(props: PageCardMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Card</Typography>

      <Demo>
        <PageCardMainPreview />
        <PageCardMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageCardMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex items-center justify-center',
        'h-auto min-h-48',
        'py-6',
      )}
    >
      <Card className={classNames('w-80')}>
        <Typography type='p1'>Заказ оформлен</Typography>

        <Typography type='p3'>
          Card - оболочка для любого контента. Внутрь кладите Typography, кнопки
          и свою разметку.
        </Typography>

        <Button size={8} variant='primary'>
          Подробнее
        </Button>
      </Card>
    </Demo.Preview>
  );
}

function PageCardMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
