import {
  PageTooltipApiArrowConstants,
  PageTooltipApiContentConstants,
  PageTooltipApiOpenConstants,
  PageTooltipApiRootConstants,
} from '@/app/components/Tooltip/constants/PageTooltipApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTooltipApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tooltip</Typography>
        <Api items={PageTooltipApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tooltip.Open</Typography>
        <Api items={PageTooltipApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tooltip.Content</Typography>
        <Api items={PageTooltipApiContentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tooltip.Content.Arrow</Typography>
        <Api items={PageTooltipApiArrowConstants} />
      </div>
    </Section>
  );
}
