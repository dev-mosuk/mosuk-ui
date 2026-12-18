'use client';

import { PageAccordionAccessibilityBullets } from '@/app/components/Accordion/constants/PageAccordionStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageAccordionAccessibility() {
  return <PageKitAccessibilitySection bullets={PageAccordionAccessibilityBullets} />;
}