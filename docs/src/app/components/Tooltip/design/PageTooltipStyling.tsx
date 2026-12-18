'use client';

import {
  PageTooltipStylingClassNameNote,
  PageTooltipStylingCssVars,
  PageTooltipStylingDataAttrs,
  PageTooltipStylingIntro,
  PageTooltipStylingVariantNote,
} from '@/app/components/Tooltip/constants/PageTooltipStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageTooltipStyling() {
  return (
    <PageKitStylingSection
      intro={PageTooltipStylingIntro}
      variantNote={PageTooltipStylingVariantNote}
      cssVars={PageTooltipStylingCssVars}
      dataAttrs={PageTooltipStylingDataAttrs.length ? PageTooltipStylingDataAttrs : undefined}
      classNameNote={PageTooltipStylingClassNameNote}
    />
  );
}
