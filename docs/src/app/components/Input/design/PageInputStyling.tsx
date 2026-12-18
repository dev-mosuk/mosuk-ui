import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageInputStyling() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Высота и оформление — `size`, `variant`, `isDanger`, `press`. CSS-переменные `--input-*` задаёт kit; не переопределяйте их на родителе. Подробнее — overview kit (`docs/overview.md`): props вместо классов, data-* и список CSS variables.
      </Typography>
    </Section>
  );
}
