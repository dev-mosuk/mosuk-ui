'use client';

import { PageResizableAccessibilityBullets } from '@/app/layout/Resizable/constants/PageResizableStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageResizableAccessibility() {
  return <PageKitAccessibilitySection bullets={PageResizableAccessibilityBullets} />;
}
