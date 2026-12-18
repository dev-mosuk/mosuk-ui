'use client';

import { PageHandbookNavConstants } from '@/app/overview/handbook/constants/PageHandbookNav.constant';
import { PageHandbookTocConstants } from '@/app/overview/handbook/constants/PageHandbookToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageHandbookContent() {
  // 0. Рендер
  return (
    <Content toc={PageHandbookTocConstants}>
      <PageArticle title='Handbook'>
        <Typography variant='tertiary' type='p3'>
          Как пользоваться @mosuk/ui: composition, глобальные и компонентные
          стили, анимация, кастомизация, формы и TypeScript. Читайте главы по
          порядку.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='chapters' className='scroll-mt-14'>
            Главы
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Kit-first гайды. Не про структуру вашего Next-приложения - про
            пакет: props, токены, host и children.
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
            Composition - children full-designed host. Styling - слои, токены,
            host и className. Дальше - motion, overrides, forms и типы. Агентам
            - те же главы плюс UI for Agents и endpoint /api/mcp.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
