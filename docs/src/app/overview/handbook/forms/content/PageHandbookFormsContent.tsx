'use client';

import { PageHandbookFormsTocConstants } from '@/app/overview/handbook/forms/constants/PageHandbookFormsToc.constant';
import { Article } from '@/shared/app/components/Article';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Code } from '@/shared/app/components/Code';
import dedent from 'dedent';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHandbookFormsContent() {
  // 0. Данные
  const fieldsetCode = dedent`
    import { Fieldset } from '@mosuk/ui/components/Fieldset';

    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Email</Fieldset.Field.Label>
        <Fieldset.Field.Input type="email" placeholder="you@example.com" />
      </Fieldset.Field>
      <Fieldset.Hint type={Fieldset.ENUMS.Type.Info}>
        На этот адрес придёт чек
      </Fieldset.Hint>
    </Fieldset>
  `;

  const inputCode = dedent`
    import { Input } from '@mosuk/ui/components/Input';
    import { Textarea } from '@mosuk/ui/components/Textarea';

    <Input size={8} variant="outline" placeholder="Имя" />
    <Textarea rows={4} placeholder="Комментарий" />
  `;

  const inputGroupCode = dedent`
    import { InputGroup } from '@mosuk/ui/components/InputGroup';
    import { Input } from '@mosuk/ui/components/Input';

    <InputGroup size={8}>
      <InputGroup.Prefix>+7</InputGroup.Prefix>
      <Input placeholder="Телефон" />
      <InputGroup.Postfix />
    </InputGroup>
  `;

  const hintCode = dedent`
    import { Hint } from '@mosuk/ui/components/Hint';

    <Hint variant="red">Обязательное поле</Hint>
  `;

  const noTypographyCode = dedent`
    // Host стилизует поле: --input-size, font-size, placeholder.
    // Значение - нативный input/textarea, без Typography внутри.

    <Input value={value} onChange={onChange} />
  `;

  // 1. Рендер
  return (
    <Content toc={PageHandbookFormsTocConstants}>
      <PageArticle title='Forms'>
        <Typography variant='tertiary' type='p3'>
          Поля и подписи через compound API kit. Tier 3 composition - не
          button-паттерн для иконок внутри input-group.
        </Typography>
      </PageArticle>

      <Section>
        <Article>
          <Typography type='h4' id='fieldset' className='scroll-mt-14'>
            Fieldset
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Import: {`@mosuk/ui/components/Fieldset`}. Связывает label, control и
            hint. Используйте слоты из доки, не плоский {`div`} + ручной{' '}
            {`htmlFor`}, если compound уже покрывает сценарий.
          </Typography>
        </Article>
        <Code language='tsx' code={fieldsetCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='input' className='scroll-mt-14'>
            Input
          </Typography>
          <Typography variant='tertiary' type='p2'>
            {`size`}, {`variant`}, invalid/disabled через props и {`data-*`} на
            host. Подпись поля - Fieldset.Field.Label или Typography снаружи
            control, не
            внутри value.
          </Typography>
        </Article>
        <Code language='tsx' code={inputCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='input-group' className='scroll-mt-14'>
            InputGroup
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Prefix/suffix и иконки - по compound/CSS feature InputGroup, не
            оборачивайте Input в Button ради иконки слева.
          </Typography>
        </Article>
        <Code language='tsx' code={inputGroupCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='hint' className='scroll-mt-14'>
            Hint
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Текст ошибки или подсказки под полем. Fieldset.Hint делегирует в Hint
            - один стиль для формы.
          </Typography>
        </Article>
        <Code language='tsx' code={hintCode} />
      </Section>

      <Section>
        <Article>
          <Typography type='h4' id='typography' className='scroll-mt-14'>
            Typography
          </Typography>
          <Typography variant='tertiary' type='p2'>
            Не вкладывайте Typography в Input / Textarea / input value. Host
            задаёт {`font-size: var(--text-sm)`} и placeholder - дублирование
            ломает выравнивание и ellipsis.
          </Typography>
        </Article>
        <Code language='tsx' code={noTypographyCode} />
      </Section>
    </Content>
  );
}