'use client';

import { PageCalendarTocConstants } from '@/app/components/Calendar/constants/PageCalendarToc.constant';
import PageCalendarAnatomy from '@/app/components/Calendar/design/PageCalendarAnatomy';
import PageCalendarA11y from '@/app/components/Calendar/design/PageCalendarA11y';
import PageCalendarApi from '@/app/components/Calendar/design/PageCalendarApi';
import PageCalendarStyling from '@/app/components/Calendar/design/PageCalendarStyling';
import PageCalendarArticle from '@/app/components/Calendar/design/PageCalendarArticle';
import PageCalendarBounds from '@/app/components/Calendar/design/PageCalendarBounds';
import PageCalendarCellIndicator from '@/app/components/Calendar/design/PageCalendarCellIndicator';
import PageCalendarControlled from '@/app/components/Calendar/design/PageCalendarControlled';
import PageCalendarDisabled from '@/app/components/Calendar/design/PageCalendarDisabled';
import PageCalendarMain from '@/app/components/Calendar/design/PageCalendarMain';
import PageCalendarSelectionMode from '@/app/components/Calendar/design/PageCalendarSelectionMode';
import PageCalendarUnavailable from '@/app/components/Calendar/design/PageCalendarUnavailable';
import PageCalendarVariant from '@/app/components/Calendar/design/PageCalendarVariant';
import PageCalendarYearPicker from '@/app/components/Calendar/design/PageCalendarYearPicker';
import { Content } from '@/shared/app/components/Content';

type PageCalendarContentProps = {
  mainDemoCode: string;
};

export default function PageCalendarContent(props: PageCalendarContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageCalendarTocConstants}>
      <PageCalendarArticle />
      <PageCalendarMain code={props.mainDemoCode} />
      <PageCalendarAnatomy />
      <PageCalendarVariant />
      <PageCalendarYearPicker />
      <PageCalendarControlled />
      <PageCalendarBounds />
      <PageCalendarUnavailable />
      <PageCalendarDisabled />
      <PageCalendarSelectionMode />
      <PageCalendarCellIndicator />
      <PageCalendarStyling />
      <PageCalendarA11y />
      <PageCalendarApi />
    </Content>
  );
}
