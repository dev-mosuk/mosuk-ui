'use client';

import { PageContextMenuAccessibilityBullets } from '@/app/components/ContextMenu/constants/PageContextMenuStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageContextMenuAccessibility() {
  return <PageKitAccessibilitySection bullets={PageContextMenuAccessibilityBullets} />;
}
