'use client';

import {
  PageSeparatorStylingClassNameNote,
  PageSeparatorStylingCssVars,
  PageSeparatorStylingDataAttrs,
  PageSeparatorStylingIntro,
  PageSeparatorStylingVariantNote,
} from '@/app/components/Separator/constants/PageSeparatorStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageSeparatorStyling() {
  return (
    <PageKitStylingSection
      intro={PageSeparatorStylingIntro}
      variantNote={PageSeparatorStylingVariantNote}
      cssVars={PageSeparatorStylingCssVars}
      dataAttrs={PageSeparatorStylingDataAttrs.length ? PageSeparatorStylingDataAttrs : undefined}
      classNameNote={PageSeparatorStylingClassNameNote}
    />
  );
}
