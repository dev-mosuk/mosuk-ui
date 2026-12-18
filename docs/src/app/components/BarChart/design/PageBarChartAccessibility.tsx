import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBarChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Подписи категорий на горизонтальных барах требуют достаточной <code className='text-inherit'>YAxis width</code>.
        Значения дублируйте в tooltip и в тексте KPI. Для стека поясняйте серии через <code className='text-inherit'>ChartLegend</code>.
      </Typography>
    </Section>
  );
}