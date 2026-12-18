import {
  PageSliderCellApiIndicatorConstants,
  PageSliderCellApiLabelConstants,
  PageSliderCellApiRootConstants,
  PageSliderCellApiThumbConstants,
  PageSliderCellApiTrackConstants,
  PageSliderCellApiValueConstants,
} from '@/app/components/SliderCell/constants/PageSliderCellApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSliderCellApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider</Typography>
        <Api items={PageSliderCellApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider.Label</Typography>
        <Api items={PageSliderCellApiLabelConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider.Value</Typography>
        <Api items={PageSliderCellApiValueConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider.Track</Typography>
        <Api items={PageSliderCellApiTrackConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider.Indicator</Typography>
        <Api items={PageSliderCellApiIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CellSlider.Thumb</Typography>
        <Api items={PageSliderCellApiThumbConstants} />
      </div>
    </Section>
  );
}
