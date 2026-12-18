'use client';

import { PagePopoverAccessibilityBullets } from '@/app/components/Popover/constants/PagePopoverStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PagePopoverAccessibility() {
  return <PageKitAccessibilitySection bullets={PagePopoverAccessibilityBullets} />;
}
