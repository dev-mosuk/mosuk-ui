'use client';

import { PageIntroductionTocConstants } from '@/app/overview/introduction/constants/PageIntroductionToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';
import Link from 'next/link';

export default function PageIntroductionContent() {
  // 0. Данные
  const importCode = dedent`
    import { Button } from 'mosuk-ui/components/Button';
    import { HeroSheet } from 'mosuk-ui/blocks/HeroSheet';
    import { ThemeProvider } from 'mosuk-ui/providers/Theme';
  `;

  // 1. Рендер
  return (
    <Content toc={PageIntroductionTocConstants}>
      <PageArticle title='Введение'>
        <Typography variant='tertiary' type='p3'>
          mosuk-ui - styled UI-kit для Next.js и Tailwind CSS 4. Между headless
          Base UI и Theme Builder HeroUI: внешность уже в пакете, кастомизация -
          через props, CSS-переменные и host className.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='philosophy' className='scroll-mt-14'>
            Философия
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Компоненты уже выглядят готово: CSS modules в слое{' '}
            <code>mosuk-ui</code>, токены в <code>@theme</code>. Нет{' '}
            <code>createTheme</code> и Theme Builder. Dark mode - атрибут{' '}
            <code>data-theme</code> и ThemeProvider (только light | dark).
            Brand - override <code>--color-primary-*</code> после импорта CSS.
          </Typography>
        </Article>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='imports' className='scroll-mt-14'>
            Импорты
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Корневого JS-барреля нет. Только subpath PascalCase:{' '}
            <code>mosuk-ui/&#123;components|blocks|providers|hooks|services|layout&#125;/Feature</code>
            . Legacy kebab ещё резолвится, но deprecated.
          </Typography>
        </Article>
        <Code language='tsx' code={importCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='styling-model' className='scroll-mt-14'>
            Стили
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Глобально - один <code>@import &apos;mosuk-ui&apos;</code>, слои и
            токены. На компоненте - props (<code>variant</code>,{' '}
            <code>size</code>), затем host <code>className</code> для layout.
            Full-designed host (Button, Chip) не перестилизовывайте через
            Typography и utility на children - см. Handbook Composition.
          </Typography>
        </Article>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='next' className='scroll-mt-14'>
            Дальше
          </Typography>
          <Typography variant='tertiary' type='p2'>
            <Link
              href='/overview/quick-start'
              className={classNames(
                'text-primary-500',
                'duration-200',
                'hover:text-primary-600',
              )}
            >
              Быстрый старт
            </Link>
            {' · '}
            <Link
              href='/overview/handbook/composition'
              className={classNames(
                'text-primary-500',
                'duration-200',
                'hover:text-primary-600',
              )}
            >
              Composition
            </Link>
            {' · '}
            <Link
              href='/overview/handbook/styling'
              className={classNames(
                'text-primary-500',
                'duration-200',
                'hover:text-primary-600',
              )}
            >
              Styling
            </Link>
            {' · '}
            <Link
              href='/overview/mcp-server'
              className={classNames(
                'text-primary-500',
                'duration-200',
                'hover:text-primary-600',
              )}
            >
              MCP Server
            </Link>
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
