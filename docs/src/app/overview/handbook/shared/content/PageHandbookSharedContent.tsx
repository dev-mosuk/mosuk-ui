'use client';

import PageHandbookNav from '@/app/overview/handbook/design/PageHandbookNav';
import { PageHandbookSharedTocConstants } from '@/app/overview/handbook/shared/constants/PageHandbookSharedToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageHandbookSharedContent() {
  // 0. Данные
  const treeCode = dedent`
    src/shared/
    ├── app/                    # оболочка, провайдеры, примитивы UI
    │   ├── components/         # Content, Code, Demo, …
    │   ├── hooks/
    │   ├── providers/          # Theme, Cookie, Toasts сайта
    │   ├── layout/             # header, sidebar, AppLayout
    │   └── constants/          # меню и прочие константы сайта
    └── microservices/          # только product-приложения (доменные API)
        └── api/
  `;

  const importCode = dedent`
    // хорошо - публичный API leaf
    import { Content } from '@/shared/app/components/Content';

    // плохо - лезть во внутренности чужого feature
    import X from '@/shared/app/components/containers/content/.partials/...';
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookSharedTocConstants}>
      <PageArticle title='Shared'>
        <PageHandbookNav href='/overview/handbook/shared' />
        <Typography variant='tertiary' type='p3'>
          Shared - общий фундамент приложения. Сюда кладут то, чем пользуются
          много страниц. Сами URL и экраны здесь не живут.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='role' className='scroll-mt-14'>
            Зачем этот слой
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Представьте дом: shared - несущие стены и общая кухня. Страницы
            {` (app/…)`} - комнаты. Комнаты берут из shared готовые вещи (layout,
            тему, таблицу кода), но не хранят в shared мебель одной комнаты.
          </Typography>
          <Typography variant='tertiary' type='p2'>
            На docs-сайте ui.mosuk.ru используется в основном {`shared/app/`}.
            Папка {`shared/microservices/`} нужна product-приложениям с доменами
            (ads, users) - в этом репозитории её нет и создавать не нужно.
          </Typography>
        </Article>
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='tree' className='scroll-mt-14'>
            Как выглядит дерево
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Features лежат плоско: kebab-папки внутри своей категории. Не
            плодите {`shared/app/my-feature/`} с собственной мини-архитектурой
            вне правил.
          </Typography>
        </Article>
        <Code language='bash' code={treeCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='deps' className='scroll-mt-14'>
            Кто от кого зависит
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Зависимости идут только вниз: страница → (доменный api, если есть)
            → {`shared/app`} + пакет {`mosuk-ui`}. Shared не импортирует
            страницы. Chrome конкретной страницы остаётся в{' '}
            {`app/.../.partials`}, не переезжает в shared «на всякий случай».
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Импортируйте публичный API leaf. Внутренности {`.partials`} чужого
            feature - закрыты.
          </Typography>
        </Article>
        <Code language='tsx' code={importCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='dont' className='scroll-mt-14'>
            Чего не класть в shared
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Не кладите: разметку одного маршрута, одноразовые формы экрана,
            shop/CRUD-сущности, копии компонентов из {`mosuk-ui`}. Если вещь
            нужна только одной странице - она живёт в {`.partials`} этой
            страницы (глава Pages).
          </Typography>
        </Article>
      </Section>
    </Content>
  );
}
