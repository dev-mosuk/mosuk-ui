import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTextEditorA11y() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        `aria-label` или `aria-labelledby` на корне; `aria-label` на кнопках тулбара.
      </Typography>
    </Section>
  );
}
