```tsx
'use client';

import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function Example() {
  return (
    <Slider defaultValue={40} className={classNames('w-64')}>
      <Slider.Value />
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}
```