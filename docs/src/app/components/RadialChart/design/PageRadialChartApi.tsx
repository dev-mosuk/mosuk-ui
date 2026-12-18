import {
  PageRadialChartApiRootConstants,
  PageRadialChartApiAngleAxisConstants,
  PageRadialChartApiBarConstants,
  PageRadialChartApiCellConstants,
  PageRadialChartApiTooltipConstants,
  PageRadialChartApiTooltipContentConstants,
} from '@/app/components/RadialChart/constants/PageRadialChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadialChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart</Typography>
        <Api items={PageRadialChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart.AngleAxis</Typography>
        <Api items={PageRadialChartApiAngleAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart.Bar</Typography>
        <Api items={PageRadialChartApiBarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart.Cell</Typography>
        <Api items={PageRadialChartApiCellConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart.Tooltip</Typography>
        <Api items={PageRadialChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>RadialChart.TooltipContent</Typography>
        <Api items={PageRadialChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
