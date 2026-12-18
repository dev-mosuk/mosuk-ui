'use client';

import { PageObserverAccessibilityBullets } from '@/app/components/Observer/constants/PageObserverStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageObserverAccessibility() {
  return <PageKitAccessibilitySection bullets={PageObserverAccessibilityBullets} />;
}
