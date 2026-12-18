import {
  PageStepperApiProgressConstants,
  PageStepperApiRootConstants,
  PageStepperApiStepConstants,
  PageStepperApiUseStepperStepConstants,
} from '@/app/components/Stepper/constants/PageStepperApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageStepperApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Stepper</Typography>
        <Api items={PageStepperApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Stepper.Step</Typography>
        <Api items={PageStepperApiStepConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Stepper.Progress</Typography>
        <Api items={PageStepperApiProgressConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useStepperStep</Typography>
        <Api items={PageStepperApiUseStepperStepConstants} />
      </div>
    </Section>
  );
}
