'use client';

import { AppShell } from '@/app/recipes/app-shell/AppShell';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

const toc = [
  { id: 'preview', label: 'Preview' },
  { id: 'uses', label: 'Uses' },
] as const;

export default function PageRecipeAppShellClient() {
  return (
    <Content toc={[...toc]}>
      <PageArticle title='App shell'>
        <Typography variant='tertiary' type='p3'>
          Обезличенный макет: три Resizable.Panel, кнопка сворачивает боковую
          панель, длинный список в ScrollShadow. Не публичный экспорт @mosuk/ui —
          для агентов get_docs recipes/app-shell.md.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='preview' className='scroll-mt-14'>
            Preview
          </Typography>
        </Article>
        <div className={classNames('w-full')}>
          <AppShell />
        </div>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='uses' className='scroll-mt-14'>
            Uses
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Связка для{' '}
            <Link href='/layout/Resizable' className='underline'>
              Resizable
            </Link>
            ,{' '}
            <Link href='/components/Button' className='underline'>
              Button
            </Link>{' '}
            и{' '}
            <Link href='/components/ScrollShadow' className='underline'>
              ScrollShadow
            </Link>
            . Агенты: get_docs path recipes/app-shell.md.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
