import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Switch } from '@mosuk/ui/components/Switch';

export default function PageSwitchAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSwitchAnatomyCode />
    </Section>
  );
}

function PageSwitchAnatomyCode() {
  // 0. Данные
  const code = `
<Switch>
  <Switch.Thumb />
</Switch>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
