'use client';

import {
  PageContextMenuStylingClassNameNote,
  PageContextMenuStylingCssVars,
  PageContextMenuStylingDataAttrs,
  PageContextMenuStylingIntro,
  PageContextMenuStylingVariantNote,
} from '@/app/components/ContextMenu/constants/PageContextMenuStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageContextMenuStyling() {
  return (
    <PageKitStylingSection
      intro={PageContextMenuStylingIntro}
      variantNote={PageContextMenuStylingVariantNote}
      cssVars={PageContextMenuStylingCssVars}
      dataAttrs={PageContextMenuStylingDataAttrs.length ? PageContextMenuStylingDataAttrs : undefined}
      classNameNote={PageContextMenuStylingClassNameNote}
    />
  );
}
