import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorPickerAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorPickerAnatomyCode />
    </Section>
  );
}

function PageColorPickerAnatomyCode() {
  // 0. Данные
  const code = `
<ColorPicker>
  <ColorPicker.Trigger />
  <ColorPicker.Popover />
</ColorPicker>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}