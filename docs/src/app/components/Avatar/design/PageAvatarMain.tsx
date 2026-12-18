'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import avatar from '@/app/components/Avatar/images/avatar.jpg';

type PageAvatarMainProps = {
  code: string;
};

export default function PageAvatarMain(props: PageAvatarMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Avatar</Typography>

      <Demo>
        <PageAvatarMainPreview />
        <PageAvatarMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageAvatarMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-3', 'h-48')}
    >
      <Avatar size={12}>
        <Avatar.View
          src={PageAvatarImageConstants}
          alt='User'
        />
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>

      <Avatar size={12} variant='primary'>
        <Avatar.Fallback>ЮС</Avatar.Fallback>
      </Avatar>
    </Demo.Preview>
  );
}

function PageAvatarMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
