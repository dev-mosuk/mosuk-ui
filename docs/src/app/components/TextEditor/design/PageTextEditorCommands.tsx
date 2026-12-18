'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function PageTextEditorCommands() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='commands' className='scroll-mt-14'>
        Commands
      </Typography>

      <Demo>
        <PageTextEditorCommandsPreview />
        <PageTextEditorCommandsCode />
      </Demo>
    </Section>
  );
}

function PageTextEditorCommandsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <TextEditor className={classNames('w-full')}>
        <TextEditor.Toolbar>
          <TextEditor.ToolbarGroup>
            <TextEditor.ToggleButton command='bold' />
            <TextEditor.ToggleButton command='italic' />
            <TextEditor.ToggleButton command='strike' />
            <TextEditor.ToggleButton command='code' />
            <TextEditor.ToggleButton command='bulletList' />
            <TextEditor.ToggleButton command='orderedList' />
            <TextEditor.ToggleButton command='blockquote' />
            <TextEditor.ActionButton action='clearFormatting' />
            <TextEditor.AlignButton align='alignLeft' />
            <TextEditor.AlignButton align='alignCenter' />
            <TextEditor.AlignButton align='alignRight' />
            <TextEditor.AlignButton align='alignJustify' />
          </TextEditor.ToolbarGroup>
        </TextEditor.Toolbar>
        <TextEditor.Content />
      </TextEditor>
    </Demo.Preview>
  );
}

function PageTextEditorCommandsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <TextEditor>
      <TextEditor.Toolbar>
        <TextEditor.ToolbarGroup>
          <TextEditor.ToggleButton command='bold' />
          <TextEditor.ToggleButton command='bulletList' />
          <TextEditor.ActionButton action='clearFormatting' />
          <TextEditor.AlignButton align='alignCenter' />
        </TextEditor.ToolbarGroup>
      </TextEditor.Toolbar>
      <TextEditor.Content />
    </TextEditor>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
