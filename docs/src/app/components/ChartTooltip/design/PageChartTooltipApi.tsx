import {
  PageChartTooltipApiContentConstants,
  PageChartTooltipApiHeaderConstants,
  PageChartTooltipApiIndicatorConstants,
  PageChartTooltipApiItemConstants,
  PageChartTooltipApiLabelConstants,
  PageChartTooltipApiRootConstants,
  PageChartTooltipApiValueConstants,
} from '@/app/components/ChartTooltip/constants/PageChartTooltipApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartTooltipApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip</Typography>
        <Api items={PageChartTooltipApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Header</Typography>
        <Api items={PageChartTooltipApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Item</Typography>
        <Api items={PageChartTooltipApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Indicator</Typography>
        <Api items={PageChartTooltipApiIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Label</Typography>
        <Api items={PageChartTooltipApiLabelConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Value</Typography>
        <Api items={PageChartTooltipApiValueConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ChartTooltip.Content</Typography>
        <Api items={PageChartTooltipApiContentConstants} />
      </div>
    </Section>
  );
}
