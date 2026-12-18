'use client';

import { PageCardAccessibilityBullets } from '@/app/components/Card/constants/PageCardStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageCardAccessibility() {
  return <PageKitAccessibilitySection bullets={PageCardAccessibilityBullets} />;
}
