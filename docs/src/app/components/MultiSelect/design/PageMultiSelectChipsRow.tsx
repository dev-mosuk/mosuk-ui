'use client';

import { X } from 'lucide-react';
import { MultiSelect, useMultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function PageMultiSelectChipsRow() {
  // 0. Данные
  const { selected, labels } = useMultiSelect();

  // 1. Рендер
  return (
    <MultiSelect.Chips>
      {selected.map((id, index) => (
        <MultiSelect.Chips.Chip key={index} value={id}>
          {labels[id] ?? id}
          <X strokeWidth={2} />
        </MultiSelect.Chips.Chip>
      ))}
    </MultiSelect.Chips>
  );
}
