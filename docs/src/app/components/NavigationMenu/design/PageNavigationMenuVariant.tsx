'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';

export default function PageNavigationMenuVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageNavigationMenuVariantPreview />
        <PageNavigationMenuVariantCode />
      </Demo>
    </Section>
  );
}

const variants = ['primary', 'secondary', 'tertiary'] as const;

function PageNavigationMenuVariantPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-4')}>
      {variants.map((item, index) => (
        <NavigationMenu key={index}>
          <NavigationMenu.List className={classNames('flex', 'gap-2')}>
            <NavigationMenu.Item>
              <NavigationMenu.Open className={classNames('button-8', 'px-3', 'cursor-pointer')}>
                {item}
              </NavigationMenu.Open>
              <NavigationMenu.Content className={classNames('p-3')}>
                <NavigationMenu.Link href='/components/navigation-menu'>
                  {item}
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Overview>
            <NavigationMenu.Overview.Popup variant={item}>
              <NavigationMenu.Viewport />
            </NavigationMenu.Overview.Popup>
          </NavigationMenu.Overview>
        </NavigationMenu>
      ))}
    </Demo.Preview>
  );
}

function PageNavigationMenuVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <NavigationMenu>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Open>primary</NavigationMenu.Open>
          <NavigationMenu.Content>Пункт</NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Overview>
        <NavigationMenu.Overview.Popup variant='primary'>
          <NavigationMenu.Viewport />
        </NavigationMenu.Overview.Popup>
      </NavigationMenu.Overview>
    </NavigationMenu>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
