import {
  PageProgressCircleApiIndicatorConstants,
  PageProgressCircleApiRootConstants,
} from '@/app/components/ProgressCircle/constants/PageProgressCircleApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageProgressCircleApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ProgressCircle</Typography>
        <Api items={PageProgressCircleApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ProgressCircle.Indicator</Typography>
        <Api items={PageProgressCircleApiIndicatorConstants} />
      </div>
    </Section>
  );
}
