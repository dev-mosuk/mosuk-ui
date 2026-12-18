import {
  PageChartLegendApiRootConstants,
  PageChartLegendApiItemConstants,
  PageChartLegendApiIndicatorConstants,
  PageChartLegendApiLabelConstants,
} from '@/app/components/ChartLegend/constants/PageChartLegendApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartLegendApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartLegend</Typography>
        <Api items={PageChartLegendApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartLegend.Item</Typography>
        <Api items={PageChartLegendApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartLegend.Indicator</Typography>
        <Api items={PageChartLegendApiIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartLegend.Label</Typography>
        <Api items={PageChartLegendApiLabelConstants} />
      </div>
    </Section>
  );
}
