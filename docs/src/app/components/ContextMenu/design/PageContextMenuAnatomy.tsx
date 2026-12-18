import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

export default function PageContextMenuAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageContextMenuAnatomyCode />
    </Section>
  );
}

function PageContextMenuAnatomyCode() {
  // 0. Данные
  const code = `
<ContextMenu>
  <ContextMenu.Open />
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup>
      <ContextMenu.Separator />
    </ContextMenu.Overview.Popup>
  </ContextMenu.Overview>
</ContextMenu>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
