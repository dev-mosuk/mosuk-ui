'use client';

import PageAvatarGroupContent from '@/app/components/AvatarGroup/content/PageAvatarGroupContent';
import classNames from 'classnames';

type PageAvatarGroupClientProps = {
  mainDemoCode: string;
};

export default function PageAvatarGroupClient(props: PageAvatarGroupClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageAvatarGroupContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
