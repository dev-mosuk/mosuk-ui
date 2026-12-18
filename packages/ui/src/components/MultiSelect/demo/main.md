```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { useState } from 'react';

export default function Example() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <MultiSelect selected={selected} onSelectChange={setSelected} placeholder='Теги' keepMounted>
      <MultiSelect.Open className={classNames('w-80')}>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox mode='multiple' selected={selected} onSelectChange={setSelected}>
            <ListBox.Item id='a' textValue='Alpha'>
              Alpha
            </ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}
```