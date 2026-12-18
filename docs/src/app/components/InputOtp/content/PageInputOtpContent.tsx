'use client';

import { PageInputOtpTocConstants } from '@/app/components/InputOtp/constants/PageInputOtpToc.constant';
import PageInputOtpAnatomy from '@/app/components/InputOtp/design/PageInputOtpAnatomy';
import PageInputOtpApi from '@/app/components/InputOtp/design/PageInputOtpApi';
import PageInputOtpArticle from '@/app/components/InputOtp/design/PageInputOtpArticle';
import PageInputOtpDanger from '@/app/components/InputOtp/design/PageInputOtpDanger';
import PageInputOtpDisabled from '@/app/components/InputOtp/design/PageInputOtpDisabled';
import PageInputOtpLength from '@/app/components/InputOtp/design/PageInputOtpLength';
import PageInputOtpMain from '@/app/components/InputOtp/design/PageInputOtpMain';
import PageInputOtpSize from '@/app/components/InputOtp/design/PageInputOtpSize';
import PageInputOtpValidationType from '@/app/components/InputOtp/design/PageInputOtpValidationType';
import PageInputOtpVariant from '@/app/components/InputOtp/design/PageInputOtpVariant';
import PageInputOtpStyling from '@/app/components/InputOtp/design/PageInputOtpStyling';
import PageInputOtpA11y from '@/app/components/InputOtp/design/PageInputOtpA11y';
import { Content } from '@/shared/app/components/Content';

type PageInputOtpContentProps = {
  mainDemoCode: string;
};

export default function PageInputOtpContent(props: PageInputOtpContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageInputOtpTocConstants}>
      <PageInputOtpArticle />
      <PageInputOtpMain code={props.mainDemoCode} />
      <PageInputOtpAnatomy />
      <PageInputOtpVariant />
      <PageInputOtpSize />
      <PageInputOtpLength />
      <PageInputOtpValidationType />
      <PageInputOtpDanger />
      <PageInputOtpDisabled />
      <PageInputOtpStyling />

      <PageInputOtpA11y />

      <PageInputOtpApi />
    </Content>
  );
}
