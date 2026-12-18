import {
  PageColorPickerApiPopoverConstants,
  PageColorPickerApiRootConstants,
  PageColorPickerApiTriggerConstants,
} from '@/app/components/ColorPicker/constants/PageColorPickerApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorPickerApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorPicker</Typography>
        <Api items={PageColorPickerApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorPicker.Trigger</Typography>
        <Api items={PageColorPickerApiTriggerConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ColorPicker.Popover</Typography>
        <Api items={PageColorPickerApiPopoverConstants} />
      </div>
    </Section>
  );
}