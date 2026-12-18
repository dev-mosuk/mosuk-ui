'use client';

import PageColorSwatchPickerContent from '@/app/components/ColorSwatchPicker/content/PageColorSwatchPickerContent';
import classNames from 'classnames';

type PageColorSwatchPickerClientProps = {
  mainDemoCode: string;
};

export default function PageColorSwatchPickerClient(props: PageColorSwatchPickerClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorSwatchPickerContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}