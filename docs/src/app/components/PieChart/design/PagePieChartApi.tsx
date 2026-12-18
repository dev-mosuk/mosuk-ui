import {
  PagePieChartApiRootConstants,
  PagePieChartApiPieConstants,
  PagePieChartApiCellConstants,
  PagePieChartApiLabelConstants,
  PagePieChartApiTooltipConstants,
  PagePieChartApiTooltipContentConstants,
} from '@/app/components/PieChart/constants/PagePieChartApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePieChartApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart</Typography>
        <Api items={PagePieChartApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart.Pie</Typography>
        <Api items={PagePieChartApiPieConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart.Cell</Typography>
        <Api items={PagePieChartApiCellConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart.Label</Typography>
        <Api items={PagePieChartApiLabelConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart.Tooltip</Typography>
        <Api items={PagePieChartApiTooltipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>PieChart.TooltipContent</Typography>
        <Api items={PagePieChartApiTooltipContentConstants} />
      </div>
    </Section>
  );
}
