import {
  PageColorSwatchPickerApiIndicatorConstants,
  PageColorSwatchPickerApiItemConstants,
  PageColorSwatchPickerApiRootConstants,
  PageColorSwatchPickerApiSwatchConstants,
} from '@/app/components/ColorSwatchPicker/constants/PageColorSwatchPickerApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSwatchPickerApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSwatchPicker</Typography>
        <Api items={PageColorSwatchPickerApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSwatchPicker.Item</Typography>
        <Api items={PageColorSwatchPickerApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSwatchPicker.Swatch</Typography>
        <Api items={PageColorSwatchPickerApiSwatchConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorSwatchPicker.Indicator</Typography>
        <Api items={PageColorSwatchPickerApiIndicatorConstants} />
      </div>
    </Section>
  );
}