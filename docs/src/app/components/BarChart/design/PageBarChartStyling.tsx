import { PageBarChartStylingConstants } from '@/app/components/BarChart/constants/PageBarChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBarChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Ориентация — проп <code className='text-inherit'>layout</code> на корне. Цвет столбцов — <code className='text-inherit'>fill</code> на{' '}
        <code className='text-inherit'>BarChart.Bar</code>. Скругление — <code className='text-inherit'>radius</code>. Классы корня:{' '}
        <code className='text-inherit'>mosuk-bar-chart</code>.
      </Typography>

      <Api items={PageBarChartStylingConstants} />
    </Section>
  );
}