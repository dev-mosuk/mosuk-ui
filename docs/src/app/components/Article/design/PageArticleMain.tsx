'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Article } from '@mosuk/ui/components/Article';

type PageArticleMainProps = {
  code: string;
};

export default function PageArticleMain(props: PageArticleMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Article
      </Typography>

      <Demo>
        <PageArticleMainPreview />
        <PageArticleMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageArticleMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Article className={classNames('w-full', 'gap-3', 'p-4', 'rounded-xl', 'bg-gray-100')}>
        <Typography type='h4'>Заголовок</Typography>
        <Typography variant='tertiary' type='p3'>
          Короткий текст рядом с заголовком.
        </Typography>
      </Article>
    </Demo.Preview>
  );
}

function PageArticleMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
