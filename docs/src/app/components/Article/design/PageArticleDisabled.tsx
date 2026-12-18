'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Article } from '@mosuk/ui/components/Article';

export default function PageArticleDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageArticleDisabledPreview />
        <PageArticleDisabledCode />
      </Demo>
    </Section>
  );
}

function PageArticleDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Article isDisabled className={classNames('gap-2', 'p-4', 'rounded-xl', 'bg-gray-100')}>
        isDisabled
      </Article>
    </Demo.Preview>
  );
}

function PageArticleDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return <Article isDisabled>isDisabled</Article>;
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
