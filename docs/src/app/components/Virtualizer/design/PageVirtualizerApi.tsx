import {
  PageVirtualizerApiRootConstants,
  PageVirtualizerApiTableDefaultsConstants,
} from '@/app/components/Virtualizer/constants/PageVirtualizerApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageVirtualizerApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Virtualizer</Typography>
        <Api items={PageVirtualizerApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS</Typography>
        <Api items={PageVirtualizerApiTableDefaultsConstants} />
      </div>
    </Section>
  );
}
