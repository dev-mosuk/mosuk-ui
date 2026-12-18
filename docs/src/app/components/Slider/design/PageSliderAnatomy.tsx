import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Slider } from '@mosuk/ui/components/Slider';

export default function PageSliderAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSliderAnatomyCode />
    </Section>
  );
}

function PageSliderAnatomyCode() {
  // 0. Данные
  const code = `
<Slider>
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Steps />
    <Slider.Thumb />
  </Slider.Track>
</Slider>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
