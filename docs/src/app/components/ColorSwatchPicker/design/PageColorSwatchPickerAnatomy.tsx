import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSwatchPickerAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorSwatchPickerAnatomyCode />
    </Section>
  );
}

function PageColorSwatchPickerAnatomyCode() {
  // 0. Данные
  const code = `
<ColorSwatchPicker>
  <ColorSwatchPicker.Item>
    <ColorSwatchPicker.Swatch />
    <ColorSwatchPicker.Indicator />
  </ColorSwatchPicker.Item>
</ColorSwatchPicker>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}