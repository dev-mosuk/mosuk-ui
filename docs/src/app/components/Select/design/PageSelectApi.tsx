'use client';

import {
  PageSelectApiInputConstants,
  PageSelectApiOpenConstants,
  PageSelectApiOverviewConstants,
  PageSelectApiOverviewPopupConstants,
  PageSelectApiRootConstants,
  PageSelectApiUseSelectConstants,
} from '@/app/components/Select/constants/PageSelectApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSelectApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Select</Typography>
        <Api items={PageSelectApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Select.Open</Typography>
        <Api items={PageSelectApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Select.Input</Typography>
        <Api items={PageSelectApiInputConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Select.Overview</Typography>
        <Api items={PageSelectApiOverviewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Select.Overview.Popup</Typography>
        <Api items={PageSelectApiOverviewPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useSelect</Typography>
        <Api items={PageSelectApiUseSelectConstants} />
      </div>
    </Section>
  );
}
