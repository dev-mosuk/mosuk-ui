import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Popover } from '@mosuk/ui/components/Popover';

export default function PagePopoverAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PagePopoverAnatomyCode />
    </Section>
  );
}

function PagePopoverAnatomyCode() {
  // 0. Данные
  const code = `
<Popover>
  <Popover.Open />
  <Popover.Overview>
    <Popover.Overview.Popup>
      <Popover.Close />
    </Popover.Overview.Popup>
  </Popover.Overview>
</Popover>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
