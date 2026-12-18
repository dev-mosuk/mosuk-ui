import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePieChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Дублируйте доли в <code className='text-inherit'>ChartLegend</code> или таблице. Ограничивайте число сегментов. Центральный
        процент в donut должен повторяться в заголовке секции.
      </Typography>
    </Section>
  );
}