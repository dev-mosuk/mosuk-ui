import {
  PageNavigationMenuApiRootConstants,
  PageNavigationMenuApiListConstants,
  PageNavigationMenuApiItemConstants,
  PageNavigationMenuApiOpenConstants,
  PageNavigationMenuApiPopupConstants,
  PageNavigationMenuApiLinkConstants,
} from '@/app/components/NavigationMenu/constants/PageNavigationMenuApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageNavigationMenuApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu</Typography>
        <Api items={PageNavigationMenuApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu.List</Typography>
        <Api items={PageNavigationMenuApiListConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu.Item</Typography>
        <Api items={PageNavigationMenuApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu.Open</Typography>
        <Api items={PageNavigationMenuApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu.Overview.Popup</Typography>
        <Api items={PageNavigationMenuApiPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>NavigationMenu.Link</Typography>
        <Api items={PageNavigationMenuApiLinkConstants} />
      </div>
    </Section>
  );
}
