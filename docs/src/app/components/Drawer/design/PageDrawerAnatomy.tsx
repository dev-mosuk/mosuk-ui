import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Drawer } from '@mosuk/ui/components/Drawer';

export default function PageDrawerAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageDrawerAnatomyCode />
    </Section>
  );
}

function PageDrawerAnatomyCode() {
  // 0. Данные
  const code = `
<Drawer>
  <Drawer.Open />
  <Drawer.Viewport>
    <Drawer.Viewport.Backdrop />
    <Drawer.Viewport.Popup>
      <Drawer.Viewport.Popup.Handle />
      <Drawer.Viewport.Popup.Header>
        <Drawer.Close />
      </Drawer.Viewport.Popup.Header>
      <Drawer.Viewport.Popup.Body />
      <Drawer.Viewport.Popup.Footer />
    </Drawer.Viewport.Popup>
  </Drawer.Viewport>
</Drawer>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
