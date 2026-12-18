'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Markdown } from '@mosuk/ui/components/Markdown';

type PageMarkdownMainProps = {
  code: string;
};

export default function PageMarkdownMain(props: PageMarkdownMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='markdown' className='scroll-mt-14'>
        Markdown
      </Typography>

      <Demo>
        <PageMarkdownMainPreview />
        <PageMarkdownMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

const SAMPLE = `# Заголовок

Параграф с **жирным** и *курсивом*.

- пункт один
- пункт два

Формула: $E = mc^2$
`;

function PageMarkdownMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-3')}>
      <Markdown>{SAMPLE}</Markdown>
    </Demo.Preview>
  );
}

function PageMarkdownMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
