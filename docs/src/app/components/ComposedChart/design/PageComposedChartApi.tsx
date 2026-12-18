import {
  PageComposedChartApiRootConstants,
  PageComposedChartApiGridConstants,
  PageComposedChartApiXAxisConstants,
  PageComposedChartApiYAxisConstants,
  PageComposedChartApiBarConstants,
  PageComposedChartApiLineConstants,
  PageComposedChartApiAreaConstants,
  PageComposedChartApiTooltipConstants,
  PageComposedChartApiTooltipContentConstants,
} from '@/app/components/ComposedChart/constants/PageComposedChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageComposedChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart</Typography>
        <Api items={PageComposedChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.Grid</Typography>
        <Api items={PageComposedChartApiGridConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.XAxis</Typography>
        <Api items={PageComposedChartApiXAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.YAxis</Typography>
        <Api items={PageComposedChartApiYAxisConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.Bar</Typography>
        <Api items={PageComposedChartApiBarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.Line</Typography>
        <Api items={PageComposedChartApiLineConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.Area</Typography>
        <Api items={PageComposedChartApiAreaConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.Tooltip</Typography>
        <Api items={PageComposedChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ComposedChart.TooltipContent</Typography>
        <Api items={PageComposedChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
