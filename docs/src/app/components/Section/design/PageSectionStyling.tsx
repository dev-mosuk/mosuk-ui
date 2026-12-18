'use client';

import {
  PageSectionStylingClassNameNote,
  PageSectionStylingCssVars,
  PageSectionStylingDataAttrs,
  PageSectionStylingIntro,
  PageSectionStylingVariantNote,
} from '@/app/components/Section/constants/PageSectionStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageSectionStyling() {
  return (
    <PageKitStylingSection
      intro={PageSectionStylingIntro}
      variantNote={PageSectionStylingVariantNote}
      cssVars={PageSectionStylingCssVars}
      dataAttrs={PageSectionStylingDataAttrs.length ? PageSectionStylingDataAttrs : undefined}
      classNameNote={PageSectionStylingClassNameNote}
    />
  );
}
