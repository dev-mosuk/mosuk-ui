'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

type PageTypographyMainProps = {
  code: string;
};

export default function PageTypographyMain(props: PageTypographyMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Typography</Typography>

      <Demo>
        <PageTypographyMainPreview />
        <PageTypographyMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTypographyMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div className={classNames('flex flex-col', 'w-full max-w-xl', 'gap-3')}>
        <Typography type='h3' variant='primary'>
          Заголовок
        </Typography>
        <Typography type='p2'>
          Основной текст страницы. По умолчанию type=p2 и variant=secondary.
        </Typography>
        <Typography variant='tertiary' type='p3'>
          Подпись и вспомогательный текст
        </Typography>
      </div>
    </Demo.Preview>
  );
}

function PageTypographyMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
