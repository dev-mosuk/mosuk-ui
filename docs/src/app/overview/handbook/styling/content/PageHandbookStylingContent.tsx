'use client';

import PageHandbookNav from '@/app/overview/handbook/design/PageHandbookNav';
import { PageHandbookStylingTocConstants } from '@/app/overview/handbook/styling/constants/PageHandbookStylingToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageHandbookStylingContent() {
  // 0. Данные
  const classNamesCode = dedent`
    classNames(
      '@container/card',
      'overflow-hidden relative flex',
      'h-10 w-full',
      'bg-white text-sm',
      'px-3 py-2 gap-2',
      'border border-gray-200 rounded-lg',
      'cursor-pointer',
      isActive && 'bg-gray-50',
      'hover:bg-gray-50',
      rest?.className,
    )
  `;

  const hostCode = dedent`
    classNames(
      'mosuk-button',
      '@container/button',
      'group/button',
      styles.button,
      rest?.className,
    )

    <button
      data-variant={variant}
      data-loading={isLoading || undefined}
    />
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookStylingTocConstants}>
      <PageArticle title='Styling'>
        <PageHandbookNav href='/overview/handbook/styling' />
        <Typography variant='tertiary' type='p3'>
          Как складывать Tailwind-классы и CSS module, чтобы стили оставались
          предсказуемыми.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='classnames' className='scroll-mt-14'>
            Порядок в classNames
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Читайте аргументы сверху вниз: контейнер/group → overflow → position
            → display → size → фон → текст → отступы → border → shadow → cursor
            → условие → hover → {`rest?.className`} последним. Так проще найти
            конфликт и не потерять внешний {`className`}.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            {`shrink-0`} ставьте только если элемент в flex реально сжимается
            (рядом {`min-w-0`} / {`truncate`}). Не на каждую иконку «на всякий
            случай».
          </Typography>
        </Article>
        <Code language='tsx' code={classNamesCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='host' className='scroll-mt-14'>
            Host и data-*
          </Typography>
          <Typography variant='tertiary' type='p2'>
            У примитива один host-класс в CSS module. Состояния и варианты -
            атрибуты {`data-*`} на DOM и селекторы {`&[data-*]`} в CSS. Так не
            размножаются {`styles.buttonPrimary`} / {`buttonDisabled`}.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            У kit на host сначала маркеры feature ({`mosuk-*`},{' '}
            {`@container/*`}, {`group/*`}), потом {`styles.*`}, потом rest.
          </Typography>
        </Article>
        <Code language='tsx' code={hostCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tokens' className='scroll-mt-14'>
            Токены
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Ритм - {`var(--spacing)`}, текст - {`--text-*`} / {`--leading-*`},
            радиусы - {`--radius-*`}, цвет - {`--color-*`} и theme vars kit. Не
            считайте {`font-size`} через {`calc(var(--spacing) * N)`}, если есть
            текстовый токен. z-index: 0-99 контент, 100-199 popover, 200+
            dialog.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
