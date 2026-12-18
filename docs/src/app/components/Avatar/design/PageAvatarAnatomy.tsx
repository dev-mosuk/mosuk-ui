import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Avatar } from '@mosuk/ui/components/Avatar';

export default function PageAvatarAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageAvatarAnatomyCode />
    </Section>
  );
}

function PageAvatarAnatomyCode() {
  // 0. Данные
  const code = `
<Avatar>
  <Avatar.View />
  <Avatar.Fallback />
</Avatar>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
