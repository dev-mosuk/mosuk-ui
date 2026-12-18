'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Article } from '@mosuk/ui/components/Article';

export default function PageArticleOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>
        Orientation
      </Typography>

      <Demo>
        <PageArticleOrientationPreview />
        <PageArticleOrientationCode />
      </Demo>
    </Section>
  );
}

function PageArticleOrientationPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['horizontal', 'vertical'] as const).map((item, index) => (
        <Article
          key={index}
          orientation={item}
          className={classNames('gap-2', 'p-4', 'rounded-xl', 'bg-gray-100')}
        >
          <span>{item}</span>
          <span>текст</span>
        </Article>
      ))}
    </Demo.Preview>
  );
}

function PageArticleOrientationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Article orientation='horizontal'>horizontal</Article>
      <Article orientation='vertical'>vertical</Article>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
