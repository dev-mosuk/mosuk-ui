import {
  PageRadarChartApiRootConstants,
  PageRadarChartApiGridConstants,
  PageRadarChartApiAngleAxisConstants,
  PageRadarChartApiRadiusAxisConstants,
  PageRadarChartApiRadarConstants,
  PageRadarChartApiTooltipConstants,
  PageRadarChartApiTooltipContentConstants,
} from '@/app/components/RadarChart/constants/PageRadarChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadarChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart</Typography>
        <Api items={PageRadarChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.Grid</Typography>
        <Api items={PageRadarChartApiGridConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.AngleAxis</Typography>
        <Api items={PageRadarChartApiAngleAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.RadiusAxis</Typography>
        <Api items={PageRadarChartApiRadiusAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.Radar</Typography>
        <Api items={PageRadarChartApiRadarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.Tooltip</Typography>
        <Api items={PageRadarChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadarChart.TooltipContent</Typography>
        <Api items={PageRadarChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
