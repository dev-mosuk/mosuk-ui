'use client';

import { PageTooltipAccessibilityBullets } from '@/app/components/Tooltip/constants/PageTooltipStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageTooltipAccessibility() {
  return <PageKitAccessibilitySection bullets={PageTooltipAccessibilityBullets} />;
}
