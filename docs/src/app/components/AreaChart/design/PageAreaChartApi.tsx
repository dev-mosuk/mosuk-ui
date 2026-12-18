import {
  PageAreaChartApiRootConstants,
  PageAreaChartApiGridConstants,
  PageAreaChartApiXAxisConstants,
  PageAreaChartApiYAxisConstants,
  PageAreaChartApiAreaConstants,
  PageAreaChartApiTooltipConstants,
  PageAreaChartApiTooltipContentConstants,
} from '@/app/components/AreaChart/constants/PageAreaChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAreaChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart</Typography>
        <Api items={PageAreaChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.Grid</Typography>
        <Api items={PageAreaChartApiGridConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.XAxis</Typography>
        <Api items={PageAreaChartApiXAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.YAxis</Typography>
        <Api items={PageAreaChartApiYAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.Area</Typography>
        <Api items={PageAreaChartApiAreaConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.Tooltip</Typography>
        <Api items={PageAreaChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>AreaChart.TooltipContent</Typography>
        <Api items={PageAreaChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
