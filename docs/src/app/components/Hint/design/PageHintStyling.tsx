import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHintStyling() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Цвет через `variant`; собственных `--hint-*` нет. Подробнее — overview kit (`docs/overview.md`): props вместо классов, data-* и список CSS variables.
      </Typography>
    </Section>
  );
}
