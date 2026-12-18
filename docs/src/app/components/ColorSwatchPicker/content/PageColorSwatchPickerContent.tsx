'use client';

import { PageColorSwatchPickerTocConstants } from '@/app/components/ColorSwatchPicker/constants/PageColorSwatchPickerToc.constant';
import PageColorSwatchPickerAccessibility from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerAccessibility';
import PageColorSwatchPickerAnatomy from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerAnatomy';
import PageColorSwatchPickerApi from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerApi';
import PageColorSwatchPickerArticle from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerArticle';
import PageColorSwatchPickerMain from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerMain';
import PageColorSwatchPickerStyling from '@/app/components/ColorSwatchPicker/design/PageColorSwatchPickerStyling';
import { Content } from '@/shared/app/components/Content';

type PageColorSwatchPickerContentProps = {
  mainDemoCode: string;
};

export default function PageColorSwatchPickerContent(props: PageColorSwatchPickerContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorSwatchPickerTocConstants}>
      <PageColorSwatchPickerArticle />
      <PageColorSwatchPickerMain code={props.mainDemoCode} />
      <PageColorSwatchPickerAnatomy />
      <PageColorSwatchPickerStyling />
      <PageColorSwatchPickerAccessibility />
      <PageColorSwatchPickerApi />
    </Content>
  );
}