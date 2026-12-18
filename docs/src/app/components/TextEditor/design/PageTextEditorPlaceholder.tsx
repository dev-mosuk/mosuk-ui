'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function PageTextEditorPlaceholder() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='placeholder' className='scroll-mt-14'>
        Placeholder
      </Typography>

      <Demo>
        <PageTextEditorPlaceholderPreview />
        <PageTextEditorPlaceholderCode />
      </Demo>
    </Section>
  );
}

function PageTextEditorPlaceholderPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <TextEditor
        placeholder='Короткое описание задачи'
        maxLength={120}
        className={classNames('w-full')}
      >
        <TextEditor.Content />
      </TextEditor>
    </Demo.Preview>
  );
}

function PageTextEditorPlaceholderCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <TextEditor placeholder='Короткое описание задачи' maxLength={120}>
      <TextEditor.Content />
    </TextEditor>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
