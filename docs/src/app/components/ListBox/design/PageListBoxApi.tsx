import {
  PageListBoxApiIndicatorConstants,
  PageListBoxApiItemConstants,
  PageListBoxApiRootConstants,
} from '@/app/components/ListBox/constants/PageListBoxApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageListBoxApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ListBox</Typography>
        <Api items={PageListBoxApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ListBox.Item</Typography>
        <Api items={PageListBoxApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ListBox.Item.Indicator</Typography>
        <Api items={PageListBoxApiIndicatorConstants} />
      </div>
    </Section>
  );
}
