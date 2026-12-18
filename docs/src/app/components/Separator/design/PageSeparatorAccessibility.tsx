'use client';

import { PageSeparatorAccessibilityBullets } from '@/app/components/Separator/constants/PageSeparatorStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageSeparatorAccessibility() {
  return <PageKitAccessibilitySection bullets={PageSeparatorAccessibilityBullets} />;
}
