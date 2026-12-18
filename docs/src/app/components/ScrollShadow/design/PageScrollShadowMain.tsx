'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageScrollShadowLinesConstants } from '@/app/components/ScrollShadow/constants/PageScrollShadowLines.constant';
import classNames from 'classnames';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';

type PageScrollShadowMainProps = {
  code: string;
};

export default function PageScrollShadowMain(props: PageScrollShadowMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ScrollShadow</Typography>

      <Demo>
        <PageScrollShadowMainPreview />
        <PageScrollShadowMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageScrollShadowMainPreview() {
  // 0. Данные
  const lines = PageScrollShadowLinesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-56', 'p-6')}
    >
      <ScrollShadow className={classNames('w-64', 'h-40')}>
        <ul className={classNames('flex flex-col gap-2', 'p-3')}>
          {lines.map((line, index) => (
            <li key={index} className={classNames('text-sm', 'font-light')}>
              {line}
            </li>
          ))}
        </ul>
      </ScrollShadow>
    </Demo.Preview>
  );
}

function PageScrollShadowMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
