```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

export default function Example() {
  return (
    <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            {cities.map((item, index) => (
              <ListBox.Item key={index} id={item.id}>
                {item.label}
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
```
