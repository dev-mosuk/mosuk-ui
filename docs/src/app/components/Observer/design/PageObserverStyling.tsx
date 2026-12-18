'use client';

import {
  PageObserverStylingClassNameNote,
  PageObserverStylingCssVars,
  PageObserverStylingDataAttrs,
  PageObserverStylingIntro,
  PageObserverStylingVariantNote,
} from '@/app/components/Observer/constants/PageObserverStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageObserverStyling() {
  return (
    <PageKitStylingSection
      intro={PageObserverStylingIntro}
      variantNote={PageObserverStylingVariantNote}
      cssVars={PageObserverStylingCssVars}
      dataAttrs={PageObserverStylingDataAttrs.length ? PageObserverStylingDataAttrs : undefined}
      classNameNote={PageObserverStylingClassNameNote}
    />
  );
}
