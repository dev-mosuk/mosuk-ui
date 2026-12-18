'use client';

import PageStepperContent from '@/app/components/Stepper/content/PageStepperContent';
import classNames from 'classnames';

type PageStepperClientProps = {
  mainDemoCode: string;
};

export default function PageStepperClient(props: PageStepperClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageStepperContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
