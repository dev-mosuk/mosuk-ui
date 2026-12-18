'use client';

import { PageDialogAccessibilityBullets } from '@/app/components/Dialog/constants/PageDialogStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageDialogAccessibility() {
  return <PageKitAccessibilitySection bullets={PageDialogAccessibilityBullets} />;
}
