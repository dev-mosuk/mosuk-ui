'use client';

import {
  PageDialogStylingClassNameNote,
  PageDialogStylingCssVars,
  PageDialogStylingDataAttrs,
  PageDialogStylingIntro,
  PageDialogStylingVariantNote,
} from '@/app/components/Dialog/constants/PageDialogStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageDialogStyling() {
  return (
    <PageKitStylingSection
      intro={PageDialogStylingIntro}
      variantNote={PageDialogStylingVariantNote}
      cssVars={PageDialogStylingCssVars}
      dataAttrs={PageDialogStylingDataAttrs.length ? PageDialogStylingDataAttrs : undefined}
      classNameNote={PageDialogStylingClassNameNote}
    />
  );
}
