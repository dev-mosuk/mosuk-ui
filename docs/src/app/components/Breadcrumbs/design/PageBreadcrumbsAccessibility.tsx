'use client';

import { PageBreadcrumbsAccessibilityBullets } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsStyling.constant';
import PageKitAccessibilitySection from '@/shared/app/design/PageKitAccessibilitySection';

export default function PageBreadcrumbsAccessibility() {
  return <PageKitAccessibilitySection bullets={PageBreadcrumbsAccessibilityBullets} />;
}
