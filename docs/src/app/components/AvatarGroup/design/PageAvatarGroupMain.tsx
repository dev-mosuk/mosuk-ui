'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarGroupPeopleConstants } from '@/app/components/AvatarGroup/constants/PageAvatarGroupPeople.constant';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';
import avatar from '@/app/components/Avatar/images/avatar.jpg';

type PageAvatarGroupMainProps = {
  code: string;
};

export default function PageAvatarGroupMain(props: PageAvatarGroupMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>AvatarGroup</Typography>

      <Demo>
        <PageAvatarGroupMainPreview />
        <PageAvatarGroupMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageAvatarGroupMainPreview() {
  // 0. Данные
  const people = PageAvatarGroupPeopleConstants.slice(0, 3);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <AvatarGroup size={10} variant='secondary'>
        {people.map((item, index) => (
          <Avatar key={index}>
            {item.useImage && (
              <Avatar.View
                src={PageAvatarImageConstants}
                alt={item.initials}
              />
            )}
            <Avatar.Fallback>{item.initials}</Avatar.Fallback>
          </Avatar>
        ))}
        <AvatarGroup.Count>+2</AvatarGroup.Count>
      </AvatarGroup>
    </Demo.Preview>
  );
}

function PageAvatarGroupMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
