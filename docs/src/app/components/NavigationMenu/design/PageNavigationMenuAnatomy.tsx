import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';

export default function PageNavigationMenuAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageNavigationMenuAnatomyCode />
    </Section>
  );
}

function PageNavigationMenuAnatomyCode() {
  // 0. Данные
  const code = `
<NavigationMenu>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Open />
      <NavigationMenu.Content>
        <NavigationMenu.Link />
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.Overview>
    <NavigationMenu.Overview.Popup>
      <NavigationMenu.Viewport />
      <NavigationMenu.Arrow />
    </NavigationMenu.Overview.Popup>
  </NavigationMenu.Overview>
  <NavigationMenu.Backdrop />
</NavigationMenu>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
