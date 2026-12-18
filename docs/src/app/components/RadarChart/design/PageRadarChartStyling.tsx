import { PageRadarChartStylingConstants } from '@/app/components/RadarChart/constants/PageRadarChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadarChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Полигоны — <code className='text-inherit'>stroke</code>, <code className='text-inherit'>fill</code>,{' '}
        <code className='text-inherit'>fillOpacity</code> на <code className='text-inherit'>RadarChart.Radar</code>. Контейнер
        квадратный: <code className='text-inherit'>mosuk-radar-chart</code>.
      </Typography>

      <Api items={PageRadarChartStylingConstants} />
    </Section>
  );
}