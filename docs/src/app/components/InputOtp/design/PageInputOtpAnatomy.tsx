import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function PageInputOtpAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageInputOtpAnatomyCode />
    </Section>
  );
}

function PageInputOtpAnatomyCode() {
  // 0. Данные
  const code = `
<InputOtp>
  <InputOtp.Input />
</InputOtp>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
