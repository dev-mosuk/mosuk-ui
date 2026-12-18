'use client';

import PageHandbookNav from '@/app/overview/handbook/design/PageHandbookNav';
import { PageHandbookPagesTocConstants } from '@/app/overview/handbook/pages/constants/PageHandbookPagesToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageHandbookPagesContent() {
  // 0. Данные
  const treeCode = dedent`
    src/app/(docs)/components/button/
      ├── page.tsx              # server: metadata, params
      ├── page.client.tsx       # client shell экрана
      └── .partials/
            ├── content/        # секции страницы (собирает экран)
            │   ├── component.tsx
            │   ├── article/
            │   ├── main/
            │   └── …
            ├── components/     # UI только этого маршрута
            └── constants/      # toc, api table, …
  `;

  const viewportCode = dedent`
    'use client';

    export default function PageAdSlugClient() {
      return (
        <>
          <div className='lg:hidden'>
            <PageAdSlugMobile />
          </div>
          <div className='hidden lg:block'>
            <PageAdSlugDesktop />
          </div>
        </>
      );
    }
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookPagesTocConstants}>
      <PageArticle title='Pages'>
        <PageHandbookNav href='/overview/handbook/pages' />
        <Typography variant='tertiary' type='p3'>
          Страница - это маршрут, который собирает уже готовые компоненты в
          экран. Здесь не изобретают kit заново.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='flow' className='scroll-mt-14'>
            Жизненный цикл файлов
          </Typography>
          <Typography variant='tertiary' type='p2'>
            {`page.tsx`} работает на сервере: metadata, разбор params, рендер
            client. {`page.client.tsx`} - клиентская оболочка (часто{' '}
            {`section`} на весь экран). Вся разметка и логика экрана - только в{' '}
            {`.partials/`}: {`content/`} собирает секции, {`components/`} держит
            переиспользуемые внутри маршрута куски.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Правило импорта: {`content`} → {`components`}. Не тащите page blocks
            kit в папку {`blocks/`} внутри маршрута - для этого есть{' '}
            {`mosuk-ui/blocks/…`}.
          </Typography>
        </Article>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tree' className='scroll-mt-14'>
            Типичное дерево docs-страницы
          </Typography>
        </Article>
        <Code language='bash' code={treeCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='viewport' className='scroll-mt-14'>
            Mobile и desktop
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Если оболочки разные: mobile до {`lg`}, desktop с {`lg+`}. Общее
            тело можно вынести в один {`content/component.tsx`}, а оболочки -
            в {`desktop/`} и {`mobile/`}. Если вёрстка одна на все ширины -
            хватит одного агрегатора без ветвления.
          </Typography>
        </Article>
        <Code language='tsx' code={viewportCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='state' className='scroll-mt-14'>
            Когда нужен Provider на странице
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Page Provider + hook - только если состояние реально делят несколько
            блоков (tabs, многошаговая форма, overlay через 2+ уровня). Один{' '}
            {`useState`} в компоненте без прокидки вниз - без Provider.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Имена: список - plural ({`PageAds*`}), деталка - singular (
            {`PageAdSlug*`}). В export не включайте имя route group в скобках.
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
