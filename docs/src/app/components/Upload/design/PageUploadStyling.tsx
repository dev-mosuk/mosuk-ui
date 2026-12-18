import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageUploadStyling() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Скрытый input; стили триггера в children `Upload.Open`. Подробнее — overview kit (`docs/overview.md`): props вместо классов, data-* и список CSS variables.
      </Typography>
    </Section>
  );
}
