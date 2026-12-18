'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Article } from '@mosuk/ui/components/Article';

export default function PageArticleAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        As
      </Typography>

      <Demo>
        <PageArticleAsPreview />
        <PageArticleAsCode />
      </Demo>
    </Section>
  );
}

function PageArticleAsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Article as='section' className={classNames('gap-2', 'p-4', 'rounded-xl', 'bg-gray-100')}>
        as=section
      </Article>
    </Demo.Preview>
  );
}

function PageArticleAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return <Article as='section'>as=section</Article>;
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
