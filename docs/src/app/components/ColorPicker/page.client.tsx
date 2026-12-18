'use client';

import PageColorPickerContent from '@/app/components/ColorPicker/content/PageColorPickerContent';
import classNames from 'classnames';

type PageColorPickerClientProps = {
  mainDemoCode: string;
};

export default function PageColorPickerClient(props: PageColorPickerClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorPickerContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}