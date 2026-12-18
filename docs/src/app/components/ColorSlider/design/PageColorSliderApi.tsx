import {
  PageColorSliderApiOutputConstants,
  PageColorSliderApiRootConstants,
  PageColorSliderApiThumbConstants,
  PageColorSliderApiTrackConstants,
} from '@/app/components/ColorSlider/constants/PageColorSliderApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSliderApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSlider</Typography>
        <Api items={PageColorSliderApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSlider.Output</Typography>
        <Api items={PageColorSliderApiOutputConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSlider.Track</Typography>
        <Api items={PageColorSliderApiTrackConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSlider.Thumb</Typography>
        <Api items={PageColorSliderApiThumbConstants} />
      </div>
    </Section>
  );
}