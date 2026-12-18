import {
  PageFieldsetApiFieldConstants,
  PageFieldsetApiHintConstants,
  PageFieldsetApiInputConstants,
  PageFieldsetApiLabelConstants,
  PageFieldsetApiRootConstants,
} from '@/app/components/Fieldset/constants/PageFieldsetApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageFieldsetApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Fieldset</Typography>
        <Api items={PageFieldsetApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Fieldset.Field</Typography>
        <Api items={PageFieldsetApiFieldConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Fieldset.Field.Label</Typography>
        <Api items={PageFieldsetApiLabelConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Fieldset.Field.Input</Typography>
        <Api items={PageFieldsetApiInputConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Fieldset.Hint</Typography>
        <Api items={PageFieldsetApiHintConstants} />
      </div>
    </Section>
  );
}
