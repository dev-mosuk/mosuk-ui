'use client';

import { PageColorPickerTocConstants } from '@/app/components/ColorPicker/constants/PageColorPickerToc.constant';
import PageColorPickerAnatomy from '@/app/components/ColorPicker/design/PageColorPickerAnatomy';
import PageColorPickerApi from '@/app/components/ColorPicker/design/PageColorPickerApi';
import PageColorPickerArticle from '@/app/components/ColorPicker/design/PageColorPickerArticle';
import PageColorPickerMain from '@/app/components/ColorPicker/design/PageColorPickerMain';
import { Content } from '@/shared/app/components/Content';

type PageColorPickerContentProps = {
  mainDemoCode: string;
};

export default function PageColorPickerContent(props: PageColorPickerContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorPickerTocConstants}>
      <PageColorPickerArticle />
      <PageColorPickerMain code={props.mainDemoCode} />
      <PageColorPickerAnatomy />
      <PageColorPickerApi />
    </Content>
  );
}