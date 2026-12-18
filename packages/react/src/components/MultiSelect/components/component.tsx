'use client';

import type { MultiSelectProps } from '@/components/MultiSelect/components/component.interface';
import { MultiSelectProvider } from '@/components/MultiSelect/providers/provider';
import React from 'react';

export function MultiSelect(props: MultiSelectProps) {
  return <MultiSelectProvider {...props} />;
}
