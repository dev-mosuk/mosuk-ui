import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function PageStepperAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageStepperAnatomyCode />
    </Section>
  );
}

function PageStepperAnatomyCode() {
  // 0. Данные
  const code = `
<Stepper>
  <Stepper.Step />
  <Stepper.Progress />
  <Stepper.Step />
</Stepper>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
