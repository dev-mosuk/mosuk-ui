'use client';

import {
  PageAccordionStylingClassNameNote,
  PageAccordionStylingCssVars,
  PageAccordionStylingDataAttrs,
  PageAccordionStylingIntro,
  PageAccordionStylingVariantNote,
} from '@/app/components/Accordion/constants/PageAccordionStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageAccordionStyling() {
  return (
    <PageKitStylingSection
      intro={PageAccordionStylingIntro}
      variantNote={PageAccordionStylingVariantNote}
      cssVars={PageAccordionStylingCssVars}
      dataAttrs={PageAccordionStylingDataAttrs}
      classNameNote={PageAccordionStylingClassNameNote}
    />
  );
}