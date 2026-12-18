'use client';

import {
  PageTabsApiContentConstants,
  PageTabsApiContentItemConstants,
  PageTabsApiHeaderConstants,
  PageTabsApiHeaderIndicatorConstants,
  PageTabsApiHeaderItemConstants,
  PageTabsApiRootConstants,
} from '@/app/components/Tabs/constants/PageTabsApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTabsApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs</Typography>
        <Api items={PageTabsApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs.Header</Typography>
        <Api items={PageTabsApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs.Header.Item</Typography>
        <Api items={PageTabsApiHeaderItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs.Header.Indicator</Typography>
        <Api items={PageTabsApiHeaderIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs.Content</Typography>
        <Api items={PageTabsApiContentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Tabs.Content.Item</Typography>
        <Api items={PageTabsApiContentItemConstants} />
      </div>
    </Section>
  );
}
