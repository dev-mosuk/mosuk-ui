'use client';

import { PageStepperTocConstants } from '@/app/components/Stepper/constants/PageStepperToc.constant';
import PageStepperAnatomy from '@/app/components/Stepper/design/PageStepperAnatomy';
import PageStepperApi from '@/app/components/Stepper/design/PageStepperApi';
import PageStepperArticle from '@/app/components/Stepper/design/PageStepperArticle';
import PageStepperControlled from '@/app/components/Stepper/design/PageStepperControlled';
import PageStepperCustomIcon from '@/app/components/Stepper/design/PageStepperCustomIcon';
import PageStepperDisplayOnly from '@/app/components/Stepper/design/PageStepperDisplayOnly';
import PageStepperMain from '@/app/components/Stepper/design/PageStepperMain';
import PageStepperOrientation from '@/app/components/Stepper/design/PageStepperOrientation';
import PageStepperProgress from '@/app/components/Stepper/design/PageStepperProgress';
import PageStepperSize from '@/app/components/Stepper/design/PageStepperSize';
import PageStepperStroke from '@/app/components/Stepper/design/PageStepperStroke';
import PageStepperVariant from '@/app/components/Stepper/design/PageStepperVariant';
import { Content } from '@/shared/app/components/Content';

type PageStepperContentProps = {
  mainDemoCode: string;
};

export default function PageStepperContent(props: PageStepperContentProps) {
  return (
    <Content toc={PageStepperTocConstants}>
      <PageStepperArticle />
      <PageStepperMain code={props.mainDemoCode} />
      <PageStepperAnatomy />
      <PageStepperVariant />
      <PageStepperSize />
      <PageStepperStroke />
      <PageStepperOrientation />
      <PageStepperControlled />
      <PageStepperDisplayOnly />
      <PageStepperCustomIcon />
      <PageStepperProgress />
      <PageStepperApi />
    </Content>
  );
}
