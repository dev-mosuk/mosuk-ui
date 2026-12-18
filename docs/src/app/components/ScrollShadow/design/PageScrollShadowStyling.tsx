'use client';

import {
  PageScrollShadowStylingClassNameNote,
  PageScrollShadowStylingCssVars,
  PageScrollShadowStylingDataAttrs,
  PageScrollShadowStylingIntro,
  PageScrollShadowStylingVariantNote,
} from '@/app/components/ScrollShadow/constants/PageScrollShadowStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageScrollShadowStyling() {
  return (
    <PageKitStylingSection
      intro={PageScrollShadowStylingIntro}
      variantNote={PageScrollShadowStylingVariantNote}
      cssVars={PageScrollShadowStylingCssVars}
      dataAttrs={PageScrollShadowStylingDataAttrs.length ? PageScrollShadowStylingDataAttrs : undefined}
      classNameNote={PageScrollShadowStylingClassNameNote}
    />
  );
}
