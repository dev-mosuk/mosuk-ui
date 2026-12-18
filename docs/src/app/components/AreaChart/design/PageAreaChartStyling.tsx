import { PageAreaChartStylingConstants } from '@/app/components/AreaChart/constants/PageAreaChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAreaChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Высоту задайте на корне через <code className='text-inherit'>className</code> (например{' '}
        <code className='text-inherit'>h-64 w-full</code>). Цвета серий — пропы <code className='text-inherit'>stroke</code> и{' '}
        <code className='text-inherit'>fill</code> на <code className='text-inherit'>AreaChart.Area</code>, обычно{' '}
        <code className='text-inherit'>var(--color-chart-N)</code>. Корень: <code className='text-inherit'>mosuk-area-chart</code>,{' '}
        <code className='text-inherit'>group/area-chart</code>.
      </Typography>

      <Api items={PageAreaChartStylingConstants} />
    </Section>
  );
}