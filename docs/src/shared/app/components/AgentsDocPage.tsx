'use client';

import { Article } from '@/shared/app/components/Article';
import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

type AgentsDocPageProps = {
  title: string;
  description: string;
  sections: Array<{
    id: string;
    heading: string;
    body: string;
    code?: { language: string; code: string };
  }>;
};

export function AgentsDocPage({
  title,
  description,
  sections,
}: AgentsDocPageProps) {
  const toc = sections.map((section) => ({
    id: section.id,
    label: section.heading,
  }));

  return (
    <Content toc={toc}>
      <PageArticle title={title}>
        <Typography variant='tertiary' type='p3'>
          {description}
        </Typography>
      </PageArticle>

      {sections.map((section) => (
        <Section key={section.id}>
          <Article>
            <Typography type='h4' id={section.id} className='scroll-mt-14'>
              {section.heading}
            </Typography>
            <Typography variant='tertiary' type='p2'>
              {section.body}
            </Typography>
          </Article>
          {section.code ? (
            <Code language={section.code.language} code={section.code.code} />
          ) : null}
        </Section>
      ))}
    </Content>
  );
}
