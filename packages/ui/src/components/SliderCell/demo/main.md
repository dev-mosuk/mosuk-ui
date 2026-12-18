```tsx
'use client';

import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function Example() {
  return (
    <CellSlider defaultValue={55} className={classNames('w-72')}>
      <CellSlider.Label>Яркость</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
        <CellSlider.Indicator />
        <CellSlider.Thumb />
      </CellSlider.Track>
    </CellSlider>
  );
}
```