'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Markdown } from '@mosuk/ui/components/Markdown';

export default function PageMarkdownStreaming() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='streaming' className='scroll-mt-14'>
        Streaming
      </Typography>

      <Demo>
        <PageMarkdownStreamingPreview />
        <PageMarkdownStreamingCode />
      </Demo>
    </Section>
  );
}

const SAMPLE = `Ответ стримится по частям.

**Жирный** фрагмент ещё не завершён`;

function PageMarkdownStreamingPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-3')}>
      <Markdown isStreaming>{SAMPLE}</Markdown>
    </Demo.Preview>
  );
}

function PageMarkdownStreamingCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Markdown isStreaming>{\`Ответ стримится по частям.

**Жирный** фрагмент ещё не завершён\`}</Markdown>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
