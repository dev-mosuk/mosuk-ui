import {
  PageSpecificationsApiItemConstants,
  PageSpecificationsApiRootConstants,
  PageSpecificationsApiSeparatorConstants,
  PageSpecificationsApiTermConstants,
  PageSpecificationsApiValueConstants,
} from '@/app/components/Specifications/constants/PageSpecificationsApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSpecificationsApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Specifications</Typography>
        <Api items={PageSpecificationsApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Specifications.Item</Typography>
        <Api items={PageSpecificationsApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Specifications.Item.Term</Typography>
        <Api items={PageSpecificationsApiTermConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Specifications.Item.Separator</Typography>
        <Api items={PageSpecificationsApiSeparatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Specifications.Item.Value</Typography>
        <Api items={PageSpecificationsApiValueConstants} />
      </div>
    </Section>
  );
}
