import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageInputOtpA11y() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        `autoComplete=one-time-code`, обязательный `length`; описание кода снаружи.
      </Typography>
    </Section>
  );
}
