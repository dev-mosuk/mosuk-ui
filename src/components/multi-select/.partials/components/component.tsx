'use client';

import type { MultiSelectProps } from '@/components/multi-select/.partials/components/component.interface';
import { MultiSelectProvider } from '@/components/multi-select/.partials/providers/provider';
import React from 'react';

export function MultiSelect(props: MultiSelectProps) {
  return <MultiSelectProvider {...props} />;
}
