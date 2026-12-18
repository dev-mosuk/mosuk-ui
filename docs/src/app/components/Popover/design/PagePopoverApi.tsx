import {
  PagePopoverApiCloseConstants,
  PagePopoverApiOpenConstants,
  PagePopoverApiOverviewConstants,
  PagePopoverApiPopupConstants,
  PagePopoverApiRootConstants,
} from '@/app/components/Popover/constants/PagePopoverApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePopoverApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Popover</Typography>
        <Api items={PagePopoverApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Popover.Open</Typography>
        <Api items={PagePopoverApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Popover.Close</Typography>
        <Api items={PagePopoverApiCloseConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Popover.Overview</Typography>
        <Api items={PagePopoverApiOverviewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Popover.Overview.Popup</Typography>
        <Api items={PagePopoverApiPopupConstants} />
      </div>
    </Section>
  );
}
