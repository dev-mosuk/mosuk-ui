'use client';

import {
  PageBreadcrumbsStylingClassNameNote,
  PageBreadcrumbsStylingCssVars,
  PageBreadcrumbsStylingDataAttrs,
  PageBreadcrumbsStylingIntro,
  PageBreadcrumbsStylingVariantNote,
} from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsStyling.constant';
import PageKitStylingSection from '@/shared/app/design/PageKitStylingSection';

export default function PageBreadcrumbsStyling() {
  return (
    <PageKitStylingSection
      intro={PageBreadcrumbsStylingIntro}
      variantNote={PageBreadcrumbsStylingVariantNote}
      cssVars={PageBreadcrumbsStylingCssVars}
      dataAttrs={PageBreadcrumbsStylingDataAttrs.length ? PageBreadcrumbsStylingDataAttrs : undefined}
      classNameNote={PageBreadcrumbsStylingClassNameNote}
    />
  );
}
