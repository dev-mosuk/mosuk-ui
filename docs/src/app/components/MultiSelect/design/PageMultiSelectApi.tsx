'use client';

import {
  PageMultiSelectApiChipConstants,
  PageMultiSelectApiChipsConstants,
  PageMultiSelectApiInputConstants,
  PageMultiSelectApiOpenConstants,
  PageMultiSelectApiOverviewConstants,
  PageMultiSelectApiOverviewPopupConstants,
  PageMultiSelectApiRootConstants,
  PageMultiSelectApiUseMultiSelectConstants,
} from '@/app/components/MultiSelect/constants/PageMultiSelectApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMultiSelectApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect</Typography>
        <Api items={PageMultiSelectApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Open</Typography>
        <Api items={PageMultiSelectApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Input</Typography>
        <Api items={PageMultiSelectApiInputConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Chips</Typography>
        <Api items={PageMultiSelectApiChipsConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Chips.Chip</Typography>
        <Api items={PageMultiSelectApiChipConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Overview</Typography>
        <Api items={PageMultiSelectApiOverviewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>MultiSelect.Overview.Popup</Typography>
        <Api items={PageMultiSelectApiOverviewPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>useMultiSelect</Typography>
        <Api items={PageMultiSelectApiUseMultiSelectConstants} />
      </div>
    </Section>
  );
}
