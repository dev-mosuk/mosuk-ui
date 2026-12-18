'use client';

import { PageSectionAccessibilityBullets } from '@/app/components/Section/constants/PageSectionStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageSectionAccessibility() {
  return <PageKitAccessibilitySection bullets={PageSectionAccessibilityBullets} />;
}
