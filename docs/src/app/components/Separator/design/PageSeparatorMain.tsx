'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';

type PageSeparatorMainProps = {
  code: string;
};

export default function PageSeparatorMain(props: PageSeparatorMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Separator</Typography>

      <Demo>
        <PageSeparatorMainPreview />
        <PageSeparatorMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSeparatorMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
        <span className={classNames('text-sm', 'font-medium')}>
          Раздел настроек
        </span>
        <Separator />
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          Separator делит блоки контента по горизонтали. По умолчанию
          orientation=horizontal и variant=primary.
        </span>
      </div>
    </Demo.Preview>
  );
}

function PageSeparatorMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
