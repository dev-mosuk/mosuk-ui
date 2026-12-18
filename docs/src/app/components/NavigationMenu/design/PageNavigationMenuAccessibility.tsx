'use client';

import { PageNavigationMenuAccessibilityBullets } from '@/app/components/NavigationMenu/constants/PageNavigationMenuStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageNavigationMenuAccessibility() {
  return <PageKitAccessibilitySection bullets={PageNavigationMenuAccessibilityBullets} />;
}
