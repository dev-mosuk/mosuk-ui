import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Dialog } from '@mosuk/ui/components/Dialog';

export default function PageDialogAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageDialogAnatomyCode />
    </Section>
  );
}

function PageDialogAnatomyCode() {
  // 0. Данные
  const code = `
<Dialog>
  <Dialog.Open />
  <Dialog.Viewport>
    <Dialog.Viewport.Backdrop />
    <Dialog.Viewport.Popup>
      <Dialog.Close />
      <Dialog.Viewport.Popup.Header />
      <Dialog.Viewport.Popup.Body />
      <Dialog.Viewport.Popup.Footer />
    </Dialog.Viewport.Popup>
  </Dialog.Viewport>
</Dialog>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
