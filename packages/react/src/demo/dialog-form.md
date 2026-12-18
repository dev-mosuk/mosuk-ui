```tsx
'use client';

import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Dialog } from '@mosuk/ui/components/Dialog';
import { Input } from '@mosuk/ui/components/Input';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';
import { useState } from 'react';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
];

export default function Example() {
  const [email, setEmail] = useState('');

  return (
    <Dialog>
      <Dialog.Open render={<Button size={8} variant='primary' />}>
        Открыть форму
      </Dialog.Open>

      <Dialog.Viewport>
        <Dialog.Viewport.Backdrop />
        <Dialog.Viewport.Popup>
          <Dialog.Viewport.Popup.Header>
            <span className={classNames('text-sm', 'font-medium')}>Заявка</span>
          </Dialog.Viewport.Popup.Header>

          <Dialog.Viewport.Popup.Body
            className={classNames('flex flex-col', 'gap-3')}
          >
            <Input
              type='email'
              size={9}
              variant='outline'
              placeholder='name@mosuk.ru'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={classNames('w-full')}
            />

            <Select placeholder='Город' keepMounted>
              <Select.Open className={classNames('w-full')}>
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
          </Dialog.Viewport.Popup.Body>

          <Dialog.Viewport.Popup.Footer
            className={classNames('flex justify-end', 'gap-2')}
          >
            <Dialog.Close render={<Button size={8} variant='secondary' />}>
              Отмена
            </Dialog.Close>
            <Dialog.Close render={<Button size={8} variant='primary' />}>
              Отправить
            </Dialog.Close>
          </Dialog.Viewport.Popup.Footer>
        </Dialog.Viewport.Popup>
      </Dialog.Viewport>
    </Dialog>
  );
}
```
