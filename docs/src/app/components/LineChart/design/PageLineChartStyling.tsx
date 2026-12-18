import { PageLineChartStylingConstants } from '@/app/components/LineChart/constants/PageLineChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLineChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Линии настраиваются на <code className='text-inherit'>LineChart.Line</code>: <code className='text-inherit'>stroke</code>,{' '}
        <code className='text-inherit'>strokeWidth</code>, <code className='text-inherit'>strokeDasharray</code>. Корень —{' '}
        <code className='text-inherit'>mosuk-line-chart</code>.
      </Typography>

      <Api items={PageLineChartStylingConstants} />
    </Section>
  );
}