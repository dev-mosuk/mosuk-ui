'use client';

import PageHandbookNav from '@/app/overview/handbook/design/PageHandbookNav';
import { PageHandbookNamingTocConstants } from '@/app/overview/handbook/naming/constants/PageHandbookNamingToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from 'mosuk-ui/components/Section';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageHandbookNamingContent() {
  // 0. Данные
  const foldersCode = dedent`
    .partials/     # private: реализация feature, снаружи не импортируют
    app/(docs)/    # group: папка для порядка, в URL не попадает
    app/[slug]/    # dynamic: сегмент URL из params
  `;

  const filesCode = dedent`
    component.tsx + component.interface.ts
    hook.ts + hook.interface.ts
    provider.tsx + provider.interface.ts

    page.tsx / page.client.tsx → export default function Page…
    shared leaf index.ts → named export (Content, Code)
  `;

  const blocksCode = dedent`
    export default function Example({ ...rest }: ExampleProps) {
      // 0. Подготовка данных
      const { locale } = useLocale();

      // 1. Состояние
      const [open, setOpen] = useState(false);

      // 2. Эффекты
      useEffect(() => { /* … */ }, []);

      // 3. Обработчики
      const onConfirm = () => { /* … */ };

      // 4. Рендер
      return (/* … */);
    }
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookNamingTocConstants}>
      <PageArticle title='Naming'>
        <PageHandbookNav href='/overview/handbook/naming' />
        <Typography variant='tertiary' type='p3'>
          Имена папок и файлов подсказывают, что можно импортировать и что
          является деталем реализации.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='folders' className='scroll-mt-14'>
            Три маркера папок
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Точка ({`.partials`}) - «внутренняя кухня»: снаружи feature сюда не
            ходят. Скобки ({`(docs)`}) - группа для порядка файлов, в адресной
            строке сегмента нет. Квадратные скобки ({`[slug]`}) - динамический
            кусок URL.
          </Typography>
        </Article>
        <Code language='bash' code={foldersCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='files' className='scroll-mt-14'>
            Файлы рядом с реализацией
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Props и типы лежат в {`*.interface.ts`} рядом с runtime-файлом.
            Страницы и partials экспортируют {`default function Page*`}. У
            shared-примитива публичный API - named из {`index.ts`}. Импорты в
            приложении - только через алиас {`@/`}.
          </Typography>
        </Article>
        <Code language='bash' code={filesCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='blocks' className='scroll-mt-14'>
            Нумерованные блоки
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Если в {`component.tsx`} / {`hook.ts`} / {`provider.tsx`} несколько
            логических шагов - разметьте их комментариями на русском:{' '}
            {`// 0. Подготовка данных`}, {`// 1. Состояние`}, …. Не нужны в
            interface, constants и CSS. Не комментируйте каждую строку.
          </Typography>
        </Article>
        <Code language='tsx' code={blocksCode} />
      </Section>
    </Content>
  );
}
