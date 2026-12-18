import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageInputOtpStyling() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        `size` на корне наследуется в слоты. `--input-otp-size-prop` с prop `size`, не с wrapper. Подробнее — overview kit (`docs/overview.md`): props вместо классов, data-* и список CSS variables.
      </Typography>
    </Section>
  );
}
