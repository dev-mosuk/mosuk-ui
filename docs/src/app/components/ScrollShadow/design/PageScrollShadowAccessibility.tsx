'use client';

import { PageScrollShadowAccessibilityBullets } from '@/app/components/ScrollShadow/constants/PageScrollShadowStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageScrollShadowAccessibility() {
  return <PageKitAccessibilitySection bullets={PageScrollShadowAccessibilityBullets} />;
}
