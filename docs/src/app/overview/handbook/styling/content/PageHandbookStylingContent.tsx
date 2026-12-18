'use client';

import { PageHandbookStylingTocConstants } from '@/app/overview/handbook/styling/constants/PageHandbookStylingToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookStylingContent() {
  // 0. Данные
  const layersCode = dedent`
    /* globals.css приложения */
    @layer properties, theme, base, mosuk-ui, components, utilities;

    /* CSS module фичи kit - @layer mosuk-ui */
  `;

  const setupCode = dedent`
    /* globals.css */
    @import '@mosuk/ui';

    /* layout.tsx - CSS первым импортом */
    import { Theme, ThemeProvider } from '@mosuk/ui/providers/Theme';

    <ThemeProvider defaultTheme={Theme.Light} storageKey="mosuk-ui-theme">
      {children}
    </ThemeProvider>
  `;

  const tokensCode = dedent`
    .card {
      gap: calc(var(--spacing) * 3);
      font-size: var(--text-sm);
      line-height: var(--leading-sm);
      border-radius: var(--radius-lg);
      color: var(--color-foreground);
    }
  `;

  const brandCode = dedent`
    /* Семантика бренда - theme vars kit, не сырые hex в экране */
    color: var(--color-primary-500);
    background: var(--color-primary-50);
  `;

  const darkCode = dedent`
    /* document.documentElement.dataset.theme = 'light' | 'dark' */
    /* Primary остаётся заметнее secondary в обеих темах */
  `;

  const zIndexCode = dedent`
    /* 0-99   - контент */
    /* 100-199 - popover, tooltip */
    /* 200+   - dialog, drawer, modal */
  `;

  const hostCode = dedent`
    import classNames from 'classnames';
    import styles from './styles.module.css';

    classNames(
      'mosuk-button',
      '@container/button',
      'group/button',
      styles.button,
      rest?.className,
    )
  `;

  const dataCode = dedent`
    <button
      data-variant={variant}
      data-loading={isLoading || undefined}
      data-disabled={isDisabled || undefined}
    />
  `;

  const moduleCode = dedent`
    /* styles.module.css - одно дерево, один host */
    .button {
      display: inline-flex;

      &[data-variant='primary'] { /* … */ }
      &[data-disabled='true'] {
        opacity: 0.5;
      }

      & :where(svg) {
        color: inherit;
      }
    }
  `;

  const propsUtilityCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    // Consumer: props
    <Button variant="primary" size={8} />

    // Редко: утилиты пакета на host (не путать с Tailwind size-*)
    <Button className="button-variant-outline button-size-9" />
  `;

  const classNameCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    // На full-designed host - только layout контекста
    <Button variant="primary" size={8} className="w-full mt-4" />

    // Не text-sm / text-zinc-* на Button ради подписи - см. Composition
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookStylingTocConstants}>
      <PageArticle title='Styling'>
        <Typography variant='tertiary' type='p3'>
          Глобальный контракт (слои, токены, dark) и стили на host (data-*,
          props, className). Без createTheme - CSS vars и props.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='layers' className='scroll-mt-14'>
            Layers
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Стили kit подключают один раз. Модули feature живут в{' '}
            {`@layer mosuk-ui`}. Источник правды - CSS пакета; при расхождении
            побеждает установленный пакет.
          </Typography>
        </Article>
        <Code language='css' code={layersCode} />
        <Code language='tsx' code={setupCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tokens' className='scroll-mt-14'>
            Токены
          </Typography>
          <Typography variant='tertiary' type='p2'>
            {`var`}, не сырые px для ритма. Spacing - {`var(--spacing)`},
            типографика - {`--text-*`} / {`--leading-*`}, радиусы -{' '}
            {`--radius-*`}, цвет - {`--color-*`}. Не считайте {`font-size`} через{' '}
            {`calc(var(--spacing) * N)`}, если есть текстовый токен.
          </Typography>
        </Article>
        <Code language='css' code={tokensCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='brand' className='scroll-mt-14'>
            Brand
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Сначала semantic tokens и variants kit. Primary scale - override{' '}
            {`--color-primary-*`} в {`:root`} после импорта. Не хардкодьте hex,
            если токен уже есть.
          </Typography>
        </Article>
        <Code language='css' code={brandCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='dark' className='scroll-mt-14'>
            Dark
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Тема: {`data-theme`} на {`documentElement`} или {`ThemeProvider`}.
            Только light | dark. Primary остаётся заметнее secondary в обеих
            темах.
          </Typography>
        </Article>
        <Code language='css' code={darkCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='z-index' className='scroll-mt-14'>
            z-index
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Диапазоны kit: контент, popover/tooltip, dialog/drawer. Не
            поднимайте произвольные z-index поверх modal без необходимости.
          </Typography>
        </Article>
        <Code language='css' code={zIndexCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='host' className='scroll-mt-14'>
            Host
          </Typography>
          <Typography variant='tertiary' type='p2'>
            У фичи один визуальный корень с {`mosuk-{feature}`},{' '}
            {`@container/{feature}`}, {`group/{feature}`} и классом из CSS
            module. У portal-оверлея host - Portal.
          </Typography>
        </Article>
        <Code language='tsx' code={hostCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='data' className='scroll-mt-14'>
            data-*
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Варианты и состояния - {`data-*`} на DOM и селекторы {`&[data-*]`} в
            CSS. Не размножайте {`styles.buttonPrimary`}. Не ломайте focus,
            disabled и invalid.
          </Typography>
        </Article>
        <Code language='tsx' code={dataCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='module' className='scroll-mt-14'>
            CSS module
          </Typography>
          <Typography variant='tertiary' type='p2'>
            В TSX один {`styles.button`} и data-атрибуты. Плоские{' '}
            {`styles.*With*`} не заводят. Порядок свойств: overflow, position,
            layout, size, spacing, type, background, border, shadow,
            interaction, motion.
          </Typography>
        </Article>
        <Code language='css' code={moduleCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='props-utility' className='scroll-mt-14'>
            Props vs @utility
          </Typography>
          <Typography variant='tertiary' type='p2'>
            В приложении предпочитайте props ({`variant`}, {`size`}). Пакет
            также регистрирует {`button-variant-*`}, {`button-size-*`} - это не
            Tailwind {`size-*`} (width/height).
          </Typography>
        </Article>
        <Code language='tsx' code={propsUtilityCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='classname' className='scroll-mt-14'>
            className
          </Typography>
          <Typography variant='tertiary' type='p2'>
            На full-designed host ({`button`}, {`chip`}, Button family) - только
            layout контекста. Внешность - {`variant`} / {`size`}. Children - см.
            Composition.
          </Typography>
        </Article>
        <Code language='tsx' code={classNameCode} />
      </Section>
    </Content>
  );
}
