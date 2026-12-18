'use client';

import { PageHandbookCompositionTocConstants } from '@/app/overview/handbook/composition/constants/PageHandbookCompositionToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookCompositionContent() {
  // 0. Данные
  const buttonGoodCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';
    import { Plus } from 'lucide-react';

    <Button variant="ghost" size={8} onClick={onAddClick}>
      <Plus strokeWidth={2} />
      Добавить «{trimmed}»
    </Button>
  `;

  const buttonBadCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';
    import { Typography } from '@mosuk/ui/components/Typography';
    import { Plus } from 'lucide-react';
    import classNames from 'classnames';

    <Button
      variant="ghost"
      size={8}
      className={classNames(overviewOptionButtonClassName, 'text-zinc-400 dark:text-zinc-500')}
      onClick={onAddClick}
    >
      <Plus strokeWidth={2} className={classNames('shrink-0')} />
      <Typography type="p4" className={classNames('min-w-0 truncate', 'text-inherit')}>
        Добавить «{trimmed}»
      </Typography>
    </Button>
  `;

  const chipCode = dedent`
    import { Chip } from '@mosuk/ui/components/Chip';
    import { Tag } from 'lucide-react';

    <Chip variant="soft" size={6}>
      <Tag strokeWidth={2} />
      Черновик
    </Chip>
  `;

  const buttonFamilyCode = dedent`
    import { Toggle } from '@mosuk/ui/components/Toggle';
    import { Segment } from '@mosuk/ui/components/Segment';
    import { Tabs } from '@mosuk/ui/components/Tabs';
    import { Empty } from '@mosuk/ui/components/Empty';

    // Внутри - тот же Button: иконка + текст, без Typography
    <Toggle.Button>Сохранить</Toggle.Button>
    <Segment.Button>Профиль</Segment.Button>
    <Tabs.Header.Item>Обзор</Tabs.Header.Item>
    <Empty.Button>Добавить</Empty.Button>
  `;

  const typographyCode = dedent`
    import { Typography } from '@mosuk/ui/components/Typography';

    <Typography type="p2" variant="secondary" isMuted>
      Текст страницы, не подпись внутри Button.
    </Typography>
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookCompositionTocConstants}>
      <PageArticle title='Composition'>
        <Typography variant='tertiary' type='p3'>
          Встроенные стили host-компонентов и что класть в children. Не
          перестилизовывайте Tailwind то, что уже задаёт CSS module kit.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='tiers' className='scroll-mt-14'>
            Tiers
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Tier 1 - {`button`}, {`chip`}: полный host ({`size`}, {`variant`},
            flex, {`font-size`}, {`& :where(svg)`}). Tier 2 - {`toggle`},{' '}
            {`segment`}, {`tabs`}, {`empty`}: публичный узел рендерит Button
            внутри - те же children. Tier 3 - {`typography`}, {`link`},{' '}
            {`input`}, {`textarea`}, {`input-group`}: другой контракт. Tier 4 -
            {`checkbox`}, {`switch`}, {`avatar`}: control / media, не «иконка +
            подпись».
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Сложные compound (table, drawer, chat) - слоты только из доки
            компонента, без выдуманных обёрток.
          </Typography>
        </Article>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='button' className='scroll-mt-14'>
            Button
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Import: {`@mosuk/ui/components/Button`}. На host уже flex, gap от{' '}
            {`--button-size`}, {`font-size`} и padding от prop {`size`},{' '}
            {`variant`} через CSS vars, svg через {`& :where(svg)`} с{' '}
            {`color: inherit`}. Props вместо utility на children:{' '}
            {`variant`}, {`size`}, {`format`}, {`isDisabled`}. {`className`} на
            Button - layout контекста ({`w-full`}, margin), не {`text-sm`} /
            {`text-zinc-*`} ради подписи.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Children: Lucide и строка или текстовый узел, {`strokeWidth={2}`} на
            иконке. Не Typography внутри, не {`shrink-0`} / {`size-*`} на svg.
            Muted action - {`variant`} ({`ghost`}, {`tertiary`}), не{' '}
            {`text-zinc-*`} на host.
          </Typography>
        </Article>
        <Typography variant='tertiary' type='p3'>
          Bad
        </Typography>
        <Code language='tsx' code={buttonBadCode} />
        <Typography variant='tertiary' type='p3'>
          Good
        </Typography>
        <Code language='tsx' code={buttonGoodCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='chip' className='scroll-mt-14'>
            Chip
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Import: {`@mosuk/ui/components/Chip`}. Тот же паттерн children, что
            Button: flex, {`font-size`} и svg от {`--chip-size`} (default 6),{' '}
            {`format`} icon, variants fill/soft/…. Не оборачивать текст в
            Typography, не размерить svg вручную.
          </Typography>
        </Article>
        <Code language='tsx' code={chipCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='button-family' className='scroll-mt-14'>
            Button family
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Внутри рендерится Button. Правила children идентичны Button - не
            дублируйте стили на compound-кнопках. У Toggle.Button default{' '}
            {`variant`} ghost, {`press`} none; {`size`} из контекста Toggle. У
            Segment в горизонтали {`size`} может быть {`segmentSize - 1`}.
          </Typography>
        </Article>
        <Code language='tsx' code={buttonFamilyCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='typography' className='scroll-mt-14'>
            Typography
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Leaf для текста страницы: {`type`}, {`variant`}, {`isMuted`},{' '}
            {`isTruncate`}. Не вкладывать Typography в Button / Chip /
            Toggle.Button / Segment.Button / Tabs.Header.Item для подписи. Не
            оборачивать кнопку в Typography ради отступов - layout снаружи
            actions.
          </Typography>
        </Article>
        <Code language='tsx' code={typographyCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='dont' className='scroll-mt-14'>
            Don't
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Не перестилизовывать подпись и иконку внутри full-designed host.
            Не обходить compound API плоскими {`div`}. Не путать input-group с
            button-паттерном. Исключения: {`w-full`} в ячейке таблицы,
            разметка design приложения, явный запрос на другой type scale -
            тогда Typography снаружи action-host.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}