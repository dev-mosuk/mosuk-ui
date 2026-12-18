import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSliderAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorSliderAnatomyCode />
    </Section>
  );
}

function PageColorSliderAnatomyCode() {
  // 0. Данные
  const code = `
<ColorSlider channel='hue'>
  <ColorSlider.Output />
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}