'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChevronDown } from 'lucide-react';
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';

type PageNavigationMenuMainProps = {
  code: string;
};

export default function PageNavigationMenuMain(props: PageNavigationMenuMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        NavigationMenu
      </Typography>

      <Demo>
        <PageNavigationMenuMainPreview />
        <PageNavigationMenuMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageNavigationMenuMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <NavigationMenu>
        <NavigationMenu.List className={classNames('flex items-center', 'gap-2')}>
          <NavigationMenu.Item>
            <NavigationMenu.Open
              className={classNames(
                'button-8',
                'inline-flex items-center',
                'gap-1',
                'px-3',
                'cursor-pointer',
              )}
            >
              Продукт
              <NavigationMenu.Icon>
                <ChevronDown strokeWidth={1.5} />
              </NavigationMenu.Icon>
            </NavigationMenu.Open>
            <NavigationMenu.Content className={classNames('flex flex-col', 'gap-2', 'p-3')}>
              <NavigationMenu.Link href='/components/button'>Button</NavigationMenu.Link>
              <NavigationMenu.Link href='/components/link'>Link</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href='/overview/quick-start'>Старт</NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Overview>
          <NavigationMenu.Overview.Popup>
            <NavigationMenu.Viewport />
            <NavigationMenu.Arrow />
          </NavigationMenu.Overview.Popup>
        </NavigationMenu.Overview>
        <NavigationMenu.Backdrop />
      </NavigationMenu>
    </Demo.Preview>
  );
}

function PageNavigationMenuMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
