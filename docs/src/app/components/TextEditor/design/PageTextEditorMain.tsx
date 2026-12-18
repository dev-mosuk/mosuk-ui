'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { TextEditor } from '@mosuk/ui/components/TextEditor';

type PageTextEditorMainProps = {
  code: string;
};

export default function PageTextEditorMain(props: PageTextEditorMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='text-editor' className='scroll-mt-14'>
        TextEditor
      </Typography>

      <Demo>
        <PageTextEditorMainPreview />
        <PageTextEditorMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTextEditorMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <TextEditor
        placeholder='Начните писать...'
        className={classNames('w-full')}
      >
        <TextEditor.Toolbar>
          <TextEditor.ToolbarGroup>
            <TextEditor.ToggleButton command='bold' />
            <TextEditor.ToggleButton command='italic' />
            <TextEditor.ToggleButton command='underline' />
            <TextEditor.ActionButton action='undo' />
            <TextEditor.ActionButton action='redo' />
            <TextEditor.AlignButton align='alignLeft' />
            <TextEditor.AlignButton align='alignCenter' />
            <TextEditor.HeadingSelect />
            <TextEditor.LinkPopover />
          </TextEditor.ToolbarGroup>
        </TextEditor.Toolbar>
        <TextEditor.Content />
      </TextEditor>
    </Demo.Preview>
  );
}

function PageTextEditorMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
