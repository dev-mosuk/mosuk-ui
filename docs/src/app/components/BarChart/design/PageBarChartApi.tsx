import {
  PageBarChartApiRootConstants,
  PageBarChartApiGridConstants,
  PageBarChartApiXAxisConstants,
  PageBarChartApiYAxisConstants,
  PageBarChartApiBarConstants,
  PageBarChartApiTooltipConstants,
  PageBarChartApiTooltipContentConstants,
} from '@/app/components/BarChart/constants/PageBarChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBarChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart</Typography>
        <Api items={PageBarChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.Grid</Typography>
        <Api items={PageBarChartApiGridConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.XAxis</Typography>
        <Api items={PageBarChartApiXAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.YAxis</Typography>
        <Api items={PageBarChartApiYAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.Bar</Typography>
        <Api items={PageBarChartApiBarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.Tooltip</Typography>
        <Api items={PageBarChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>BarChart.TooltipContent</Typography>
        <Api items={PageBarChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
