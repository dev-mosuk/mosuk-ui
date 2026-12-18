'use client';

import PageKeyboardContent from '@/app/components/Keyboard/content/PageKeyboardContent';
import classNames from 'classnames';

type PageKeyboardClientProps = {
  mainDemoCode: string;
};

export default function PageKeyboardClient(props: PageKeyboardClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageKeyboardContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
