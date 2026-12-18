'use client';

import {
  PageCardStylingClassNameNote,
  PageCardStylingCssVars,
  PageCardStylingDataAttrs,
  PageCardStylingIntro,
  PageCardStylingVariantNote,
} from '@/app/components/Card/constants/PageCardStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageCardStyling() {
  return (
    <PageKitStylingSection
      intro={PageCardStylingIntro}
      variantNote={PageCardStylingVariantNote}
      cssVars={PageCardStylingCssVars}
      dataAttrs={PageCardStylingDataAttrs.length ? PageCardStylingDataAttrs : undefined}
      classNameNote={PageCardStylingClassNameNote}
    />
  );
}
