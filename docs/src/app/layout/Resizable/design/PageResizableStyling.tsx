'use client';

import {
  PageResizableStylingClassNameNote,
  PageResizableStylingCssVars,
  PageResizableStylingDataAttrs,
  PageResizableStylingIntro,
  PageResizableStylingVariantNote,
} from '@/app/layout/Resizable/constants/PageResizableStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageResizableStyling() {
  return (
    <PageKitStylingSection
      intro={PageResizableStylingIntro}
      variantNote={PageResizableStylingVariantNote}
      cssVars={PageResizableStylingCssVars}
      dataAttrs={PageResizableStylingDataAttrs.length ? PageResizableStylingDataAttrs : undefined}
      classNameNote={PageResizableStylingClassNameNote}
    />
  );
}
