import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function PageSliderCellAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSliderCellAnatomyCode />
    </Section>
  );
}

function PageSliderCellAnatomyCode() {
  // 0. Данные
  const code = `
<CellSlider>
  <CellSlider.Label />
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
