import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAreaChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        SVG-график не заменяет таблицу данных: рядом с карточкой KPI дублируйте итог текстом. При нескольких сериях
        добавьте <code className='text-inherit'>ChartLegend</code> или осмысленные имена в tooltip. Для sparkline без
        осей задайте <code className='text-inherit'>aria-label</code> на корне. Чувствительность к движению:{' '}
        <code className='text-inherit'>isAnimationActive=&#123;false&#125;</code> на <code className='text-inherit'>Area</code>.
      </Typography>
    </Section>
  );
}