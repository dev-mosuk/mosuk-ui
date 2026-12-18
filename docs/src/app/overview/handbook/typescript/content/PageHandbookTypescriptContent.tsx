'use client';

import { PageHandbookTypescriptTocConstants } from '@/app/overview/handbook/typescript/constants/PageHandbookTypescriptToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookTypescriptContent() {
  // 0. Данные
  const compoundCode = dedent`
    import { Tabs } from '@mosuk/ui/components/Tabs';
    import { Fieldset } from '@mosuk/ui/components/Fieldset';
    import { Popover } from '@mosuk/ui/components/Popover';

    <Tabs.Header>
      <Tabs.Header.Item value="a">One</Tabs.Header.Item>
    </Tabs.Header>

    <Fieldset.Field.Label />
    <Popover.Overview.Popup />
  `;

  const propsNamespaceCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';
    import { Input } from '@mosuk/ui/components/Input';

    type SubmitProps = Button.Props<'button'>;

    function TextField(props: Input.Props<'input'>) {
      return <Input {...props} />;
    }
  `;

  const enumsCode = dedent`
    import { Button } from '@mosuk/ui/components/Button';

    const variant = Button.ENUMS.Variant.Primary;
  `;

  const pickOmitCode = dedent`
    import type { Select } from '@mosuk/ui/components/Select';
    import type { InputGroup } from '@mosuk/ui/components/InputGroup';

    type SelectOpenProps = Select.Open.Props &
      Pick<InputGroup.Props, 'variant' | 'size'>;
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookTypescriptTocConstants}>
      <PageArticle title='TypeScript'>
        <Typography variant='tertiary' type='p3'>
          Типы публичного API: compound-потомки и namespace {`.Props`} у корня
          feature.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='compound' className='scroll-mt-14'>
            Compound
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Слоты - статические поля на корне: {`Feature.Part`}, иногда вложенные
            ({`Tabs.Header.Item`}). Импорт один subpath на feature; не
            импортируйте внутренние {`contexts/`} пакета.
          </Typography>
        </Article>
        <Code language='tsx' code={compoundCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='props-namespace' className='scroll-mt-14'>
            Props
          </Typography>
          <Typography variant='tertiary' type='p2'>
            У exported корня объявлен namespace: {`Button.Props<C>`},{' '}
            {`Input.Props`}, {`ThemeProvider.Props`}. Дженерик {`C`} - полиморфный
            элемент host, когда фича поддерживает {`as`}.
          </Typography>
        </Article>
        <Code language='tsx' code={propsNamespaceCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='enums' className='scroll-mt-14'>
            ENUMS
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Строковые литералы в props совместимы с enum на {`Feature.ENUMS`}.
            Удобно в таблицах констант приложения без дублирования union вручную.
          </Typography>
        </Article>
        <Code language='tsx' code={enumsCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='pick-omit' className='scroll-mt-14'>
            Pick / Omit
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Обёртки в приложении собирают типы из публичных {`.Props`} соседних
            фич: {`Pick<InputGroup.Props, 'variant' | 'size'>`} в open-триггере
            Select, {`Omit`} для скрытия слотов. Не копируйте интерфейсы из
            исходников пакета.
          </Typography>
        </Article>
        <Code language='tsx' code={pickOmitCode} />
      </Section>
    </Content>
  );
}