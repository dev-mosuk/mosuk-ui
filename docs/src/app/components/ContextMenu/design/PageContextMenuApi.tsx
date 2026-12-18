import {
  PageContextMenuApiOpenConstants,
  PageContextMenuApiOverviewConstants,
  PageContextMenuApiPopupConstants,
  PageContextMenuApiRootConstants,
  PageContextMenuApiSeparatorConstants,
} from '@/app/components/ContextMenu/constants/PageContextMenuApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageContextMenuApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ContextMenu</Typography>
        <Api items={PageContextMenuApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ContextMenu.Open</Typography>
        <Api items={PageContextMenuApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ContextMenu.Overview</Typography>
        <Api items={PageContextMenuApiOverviewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ContextMenu.Overview.Popup</Typography>
        <Api items={PageContextMenuApiPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>ContextMenu.Separator</Typography>
        <Api items={PageContextMenuApiSeparatorConstants} />
      </div>
    </Section>
  );
}
