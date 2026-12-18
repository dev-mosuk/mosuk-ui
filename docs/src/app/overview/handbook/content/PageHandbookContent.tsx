'use client';

import { PageHandbookNavConstants } from '@/app/overview/handbook/constants/PageHandbookNav.constant';
import { PageHandbookTocConstants } from '@/app/overview/handbook/constants/PageHandbookToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';
import Link from 'next/link';

export default function PageHandbookContent() {
  // 0. Рендер
  return (
    <Content toc={PageHandbookTocConstants}>
      <PageArticle title='Handbook'>
        <Typography variant='tertiary' type='p3'>
          Как устроено приложение на Next.js и mosuk-ui. Читайте главы по
          порядку: сначала общие слои, потом имена и стили.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='chapters' className='scroll-mt-14'>
            Главы
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Каждая глава - отдельная страница в меню Handbook. Ниже - краткое
            оглавление.
          </Typography>
        </Article>

        {PageHandbookNavConstants.map((chapter, index) => (
          <Article key={index}>
            <Typography type='h4' className='scroll-mt-14'>
              <Link
                href={chapter.href}
                className={classNames(
                  'text-primary-500',
                  'duration-200',
                  'hover:text-primary-600',
                )}
              >
                {chapter.label}
              </Link>
            </Typography>
          </Article>
        ))}
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='how-to-read' className='scroll-mt-14'>
            Как читать
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Если вы впервые в проекте: Shared → Components → Pages объясняют,
            куда класть код. Naming и Styling - правила имён и классов. Агентам
            нужны те же главы и MCP Server в Getting Started.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
