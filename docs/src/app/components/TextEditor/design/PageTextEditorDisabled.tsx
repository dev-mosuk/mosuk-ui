'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function PageTextEditorDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageTextEditorDisabledPreview />
        <PageTextEditorDisabledCode />
      </Demo>
    </Section>
  );
}

function PageTextEditorDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-4', 'w-full', 'p-2')}>
      <TextEditor isDisabled className={classNames('w-full')}>
        <TextEditor.Toolbar>
          <TextEditor.ToolbarGroup>
            <TextEditor.ToggleButton command='bold' />
            <TextEditor.ToggleButton command='italic' />
          </TextEditor.ToolbarGroup>
        </TextEditor.Toolbar>
        <TextEditor.Content />
      </TextEditor>

      <TextEditor isReadOnly className={classNames('w-full')}>
        <TextEditor.Toolbar>
          <TextEditor.ToolbarGroup>
            <TextEditor.ToggleButton command='bold' />
          </TextEditor.ToolbarGroup>
        </TextEditor.Toolbar>
        <TextEditor.Content />
      </TextEditor>
    </Demo.Preview>
  );
}

function PageTextEditorDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <TextEditor isDisabled>
        <TextEditor.Content />
      </TextEditor>
      <TextEditor isReadOnly>
        <TextEditor.Content />
      </TextEditor>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
