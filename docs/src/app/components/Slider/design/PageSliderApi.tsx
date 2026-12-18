import {
  PageSliderApiIndicatorConstants,
  PageSliderApiRootConstants,
  PageSliderApiStepsConstants,
  PageSliderApiThumbConstants,
  PageSliderApiTrackConstants,
  PageSliderApiValueConstants,
} from '@/app/components/Slider/constants/PageSliderApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSliderApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider</Typography>
        <Api items={PageSliderApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider.Value</Typography>
        <Api items={PageSliderApiValueConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider.Track</Typography>
        <Api items={PageSliderApiTrackConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider.Indicator</Typography>
        <Api items={PageSliderApiIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider.Steps</Typography>
        <Api items={PageSliderApiStepsConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Slider.Thumb</Typography>
        <Api items={PageSliderApiThumbConstants} />
      </div>
    </Section>
  );
}
