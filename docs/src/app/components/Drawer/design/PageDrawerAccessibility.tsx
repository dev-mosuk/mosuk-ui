'use client';

import { PageDrawerAccessibilityBullets } from '@/app/components/Drawer/constants/PageDrawerStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageDrawerAccessibility() {
  return <PageKitAccessibilitySection bullets={PageDrawerAccessibilityBullets} />;
}
