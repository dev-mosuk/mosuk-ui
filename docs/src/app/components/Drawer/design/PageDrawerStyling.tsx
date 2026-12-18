'use client';

import {
  PageDrawerStylingClassNameNote,
  PageDrawerStylingCssVars,
  PageDrawerStylingDataAttrs,
  PageDrawerStylingIntro,
  PageDrawerStylingVariantNote,
} from '@/app/components/Drawer/constants/PageDrawerStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageDrawerStyling() {
  return (
    <PageKitStylingSection
      intro={PageDrawerStylingIntro}
      variantNote={PageDrawerStylingVariantNote}
      cssVars={PageDrawerStylingCssVars}
      dataAttrs={PageDrawerStylingDataAttrs.length ? PageDrawerStylingDataAttrs : undefined}
      classNameNote={PageDrawerStylingClassNameNote}
    />
  );
}
