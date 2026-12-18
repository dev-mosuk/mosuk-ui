'use client';

import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { AppShell } from '@kit-src/recipes/AppShell/AppShell';
import classNames from 'classnames';
import Link from 'next/link';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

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
          панель, длинный список в ScrollShadow. Не публичный экспорт
          mosuk-ui — исходник в packages/react/src/recipes/AppShell.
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
