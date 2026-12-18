'use client';

import PageTimePickerContent from '@/app/components/TimePicker/content/PageTimePickerContent';
import classNames from 'classnames';

type PageTimePickerClientProps = {
  mainDemoCode: string;
};

export default function PageTimePickerClient(props: PageTimePickerClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTimePickerContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}