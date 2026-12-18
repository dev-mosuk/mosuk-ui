'use client';

import {
  PagePopoverStylingClassNameNote,
  PagePopoverStylingCssVars,
  PagePopoverStylingDataAttrs,
  PagePopoverStylingIntro,
  PagePopoverStylingVariantNote,
} from '@/app/components/Popover/constants/PagePopoverStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PagePopoverStyling() {
  return (
    <PageKitStylingSection
      intro={PagePopoverStylingIntro}
      variantNote={PagePopoverStylingVariantNote}
      cssVars={PagePopoverStylingCssVars}
      dataAttrs={PagePopoverStylingDataAttrs.length ? PagePopoverStylingDataAttrs : undefined}
      classNameNote={PagePopoverStylingClassNameNote}
    />
  );
}
