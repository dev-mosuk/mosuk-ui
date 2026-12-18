'use client';

import PageHandbookNav from '@/app/overview/handbook/design/PageHandbookNav';
import { PageHandbookComponentsTocConstants } from '@/app/overview/handbook/components/constants/PageHandbookComponentsToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageHandbookComponentsContent() {
  // 0. Данные
  const whereCode = dedent`
    // 1) готовый контрол из kit
    import { Button } from 'mosuk-ui/components/Button';
    import { Breadcrumbs } from 'mosuk-ui/components/Breadcrumbs';

    // 2) примитив сайта документации / приложения
    import { Content } from '@/shared/app/components/Content';

    // 3) кусок только этого экрана
    import PageAdSlugPartialsCard from '@/app/.../.partials/components/card/component';
  `;

  const triadCode = dedent`
    import { ToastsProvider } from 'mosuk-ui/providers/Toasts';
    import { useToasts } from 'mosuk-ui/hooks/Toasts';
    import { toastsService } from 'mosuk-ui/services/Toasts';

    // Provider - один раз в root layout
    // useToasts - внутри React-дерева под Provider
    // toastsService - снаружи React (ответ API, не из компонента)
  `;

  const tailwindCode = dedent`
    import classNames from 'classnames';

    <div
      className={classNames(
        'group/row',
        'flex items-center gap-2',
        'h-10 w-full px-3',
        'bg-white text-sm border rounded-lg',
        'hover:bg-gray-50',
        rest?.className, // всегда последним
      )}
    />
  `;

  const cssCode = dedent`
    @layer components {
      .button {
        display: flex;
        font-size: var(--text-sm);

        &[data-variant='primary'] { /* … */ }
        &[data-loading='true'] { /* … */ }
      }
    }
  `;

  const propsCode = dedent`
    type ButtonOwnProps = {
      variant?: 'primary' | 'secondary';
      isDisabled?: boolean; // не disabled
      isLoading?: boolean;
      className?: string;
      children?: React.ReactNode;
    };
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookComponentsTocConstants}>
      <PageArticle title='Components'>
        <PageHandbookNav href='/overview/handbook/components' />
        <Typography variant='tertiary' type='p3'>
          UI собирают из трёх мест. Правила одни: как писать классы, CSS module и
          публичные props.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='where' className='scroll-mt-14'>
            Три места для UI
          </Typography>
          <Typography variant='tertiary' type='p2'>
            1) {`mosuk-ui`} - готовые leaf ({`components/`}) и составные блоки
            страницы ({`blocks/`}). 2) {`shared/app/components`} - примитивы
            вашего приложения (у docs - Content, Demo, Code). 3){' '}
            {`.partials/components`} маршрута - только этот экран.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Сначала ищите в kit. Не копируйте исходники kit в {`src/`}. Импорт
            только subpath feature:{' '}
            {`mosuk-ui/components/button`}, не через {`.partials`}.
          </Typography>
        </Article>
        <Code language='tsx' code={whereCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='triad' className='scroll-mt-14'>
            Triad: Provider → hook → service
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Некоторые возможности kit живут тройкой. Provider вешают на root
            layout один раз. Hook читает состояние внутри дерева. Service
            вызывает то же API из кода вне React (после fetch, в утилите).
          </Typography>
        </Article>
        <Code language='tsx' code={triadCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tailwind' className='scroll-mt-14'>
            Tailwind на экранах
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Группируйте утилиты в {`classNames`}: layout → size → цвет → отступы
            → border → hover → входящий {`className`} последним. Стандарт проекта
            - пакет {`classnames`}, не {`cn`}/{`cva`}. Подробный порядок - глава
            Styling.
          </Typography>
        </Article>
        <Code language='tsx' code={tailwindCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='css' className='scroll-mt-14'>
            CSS module у примитива
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Один host-класс, состояния через {`data-*`} на DOM и{' '}
            {`&[data-*]`} в CSS. Не плодите {`styles.buttonDisabled`}. Размеры
            текста и радиусы - через CSS-переменные kit ({`--text-*`},{' '}
            {`--radius-*`}).
          </Typography>
        </Article>
        <Code language='css' code={cssCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='props' className='scroll-mt-14'>
            Публичные props
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Снаружи компонента флаги называются {`is*`}/{`has*`}/{`can*`} (
            {`isDisabled`}, {`isOpen`}), а не DOM-именами {`disabled`}/{`open`}.
            Варианты - enum ({`variant="primary"`}), не {`isPrimary`}. Defaults -
            из constants feature, не магические литералы в сигнатуре без имени.
          </Typography>
        </Article>
        <Code language='tsx' code={propsCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='dont' className='scroll-mt-14'>
            Anti-patterns
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Выдуманный import path; импорт {`.partials`} kit; дубль Button в
            {` src/`}; публичный {`disabled`} вместо {`isDisabled`}; скелетон
            «на глаз» вместо {`mosuk-ui/components/skeleton`}.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
