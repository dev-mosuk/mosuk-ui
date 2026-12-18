'use client';

import {
  PageNavigationMenuStylingClassNameNote,
  PageNavigationMenuStylingCssVars,
  PageNavigationMenuStylingDataAttrs,
  PageNavigationMenuStylingIntro,
  PageNavigationMenuStylingVariantNote,
} from '@/app/components/NavigationMenu/constants/PageNavigationMenuStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageNavigationMenuStyling() {
  return (
    <PageKitStylingSection
      intro={PageNavigationMenuStylingIntro}
      variantNote={PageNavigationMenuStylingVariantNote}
      cssVars={PageNavigationMenuStylingCssVars}
      dataAttrs={PageNavigationMenuStylingDataAttrs.length ? PageNavigationMenuStylingDataAttrs : undefined}
      classNameNote={PageNavigationMenuStylingClassNameNote}
    />
  );
}
