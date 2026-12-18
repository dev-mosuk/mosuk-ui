'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarGroupPeopleConstants } from '@/app/components/AvatarGroup/constants/PageAvatarGroupPeople.constant';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export default function PageAvatarGroupMax() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='max' className='scroll-mt-14'>Max</Typography>

      <Demo>
        <PageAvatarGroupMaxPreview />
        <PageAvatarGroupMaxCode />
      </Demo>
    </Section>
  );
}

function PageAvatarGroupMaxPreview() {
  // 0. Данные
  const people = PageAvatarGroupPeopleConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <AvatarGroup size={10} variant='secondary' max={3}>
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
      </AvatarGroup>
    </Demo.Preview>
  );
}

function PageAvatarGroupMaxCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <AvatarGroup size={10} variant='secondary' max={3}>
      <Avatar>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>АН</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>ИС</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>ДК</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>ЕП</Avatar.Fallback>
      </Avatar>
    </AvatarGroup>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
