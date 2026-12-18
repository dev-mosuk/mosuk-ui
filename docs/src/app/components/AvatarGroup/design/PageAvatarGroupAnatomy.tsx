import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export default function PageAvatarGroupAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageAvatarGroupAnatomyCode />
    </Section>
  );
}

function PageAvatarGroupAnatomyCode() {
  // 0. Данные
  const code = `
<AvatarGroup>
  <Avatar>
    <Avatar.View />
    <Avatar.Fallback />
  </Avatar>
  <AvatarGroup.Count />
</AvatarGroup>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
