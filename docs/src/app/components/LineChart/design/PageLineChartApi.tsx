import {
  PageLineChartApiRootConstants,
  PageLineChartApiGridConstants,
  PageLineChartApiXAxisConstants,
  PageLineChartApiYAxisConstants,
  PageLineChartApiLineConstants,
  PageLineChartApiTooltipConstants,
  PageLineChartApiTooltipContentConstants,
} from '@/app/components/LineChart/constants/PageLineChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLineChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart</Typography>
        <Api items={PageLineChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.Grid</Typography>
        <Api items={PageLineChartApiGridConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.XAxis</Typography>
        <Api items={PageLineChartApiXAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.YAxis</Typography>
        <Api items={PageLineChartApiYAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.Line</Typography>
        <Api items={PageLineChartApiLineConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.Tooltip</Typography>
        <Api items={PageLineChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>LineChart.TooltipContent</Typography>
        <Api items={PageLineChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
