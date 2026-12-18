import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageInputA11y() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        `isDanger` → `aria-invalid`; связывайте label и ошибку через `aria-describedby`. `isDisabled`/`isReadOnly` — нативные атрибуты.
      </Typography>
    </Section>
  );
}
