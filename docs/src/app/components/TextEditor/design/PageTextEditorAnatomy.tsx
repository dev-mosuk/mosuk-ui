import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function PageTextEditorAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTextEditorAnatomyCode />
    </Section>
  );
}

function PageTextEditorAnatomyCode() {
  // 0. Данные
  const code = `
<TextEditor>
  <TextEditor.Toolbar>
    <TextEditor.ToolbarGroup>
      <TextEditor.ToggleButton />
      <TextEditor.ActionButton />
      <TextEditor.CommandButton />
      <TextEditor.AlignButton />
      <TextEditor.HeadingSelect />
      <TextEditor.LinkPopover />
    </TextEditor.ToolbarGroup>
  </TextEditor.Toolbar>
  <TextEditor.Content />
</TextEditor>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
