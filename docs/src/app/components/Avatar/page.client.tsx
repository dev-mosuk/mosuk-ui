'use client';

import PageAvatarContent from '@/app/components/Avatar/content/PageAvatarContent';
import classNames from 'classnames';

type PageAvatarClientProps = {
  mainDemoCode: string;
};

export default function PageAvatarClient(props: PageAvatarClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageAvatarContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
