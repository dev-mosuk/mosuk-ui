import {
  PageToggleApiButtonConstants,
  PageToggleApiIndicatorConstants,
  PageToggleApiRootConstants,
} from '@/app/components/Toggle/constants/PageToggleApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToggleApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toggle</Typography>
        <Api items={PageToggleApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toggle.Button</Typography>
        <Api items={PageToggleApiButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Toggle.Indicator</Typography>
        <Api items={PageToggleApiIndicatorConstants} />
      </div>
    </Section>
  );
}
