'use client';

import { PageTimePickerTocConstants } from '@/app/components/TimePicker/constants/PageTimePickerToc.constant';
import PageTimePickerAnatomy from '@/app/components/TimePicker/design/PageTimePickerAnatomy';
import PageTimePickerApi from '@/app/components/TimePicker/design/PageTimePickerApi';
import PageTimePickerArticle from '@/app/components/TimePicker/design/PageTimePickerArticle';
import PageTimePickerMain from '@/app/components/TimePicker/design/PageTimePickerMain';
import { Content } from '@/shared/app/components/Content';

type PageTimePickerContentProps = {
  mainDemoCode: string;
};

export default function PageTimePickerContent(props: PageTimePickerContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageTimePickerTocConstants}>
      <PageTimePickerArticle />
      <PageTimePickerMain code={props.mainDemoCode} />
      <PageTimePickerAnatomy />
      <PageTimePickerApi />
    </Content>
  );
}