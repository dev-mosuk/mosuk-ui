import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadarChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Добавьте таблицу метрик или текстовое резюме сравнения. Две серии требуют легенды с именами, а не только цвета
        полигона.
      </Typography>
    </Section>
  );
}