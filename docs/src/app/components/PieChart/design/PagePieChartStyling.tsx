import { PagePieChartStylingConstants } from '@/app/components/PieChart/constants/PagePieChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePieChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Цвета сегментов — <code className='text-inherit'>fill</code> на <code className='text-inherit'>PieChart.Cell</code>. Donut —{' '}
        <code className='text-inherit'>innerRadius</code> / <code className='text-inherit'>outerRadius</code> на{' '}
        <code className='text-inherit'>Pie</code>. Корень <code className='text-inherit'>mosuk-pie-chart</code>.
      </Typography>

      <Api items={PagePieChartStylingConstants} />
    </Section>
  );
}