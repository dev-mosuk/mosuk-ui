import {
  PageCheckboxApiIndicatorConstants,
  PageCheckboxApiRootConstants,
} from '@/app/components/Checkbox/constants/PageCheckboxApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCheckboxApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Checkbox</Typography>
        <Api items={PageCheckboxApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Checkbox.Indicator</Typography>
        <Api items={PageCheckboxApiIndicatorConstants} />
      </div>
    </Section>
  );
}
