'use client';

import PageInputOtpContent from '@/app/components/InputOtp/content/PageInputOtpContent';
import classNames from 'classnames';

type PageInputOtpClientProps = {
  mainDemoCode: string;
};

export default function PageInputOtpClient(props: PageInputOtpClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageInputOtpContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
