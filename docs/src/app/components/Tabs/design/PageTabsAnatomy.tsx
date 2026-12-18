import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function PageTabsAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTabsAnatomyCode />
    </Section>
  );
}

function PageTabsAnatomyCode() {
  // 0. Данные
  const code = `
<Tabs>
  <Tabs.Header>
    <Tabs.Header.Indicator />
    <Tabs.Header.Item />
  </Tabs.Header>
  <Tabs.Content>
    <Tabs.Content.Item />
  </Tabs.Content>
</Tabs>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
