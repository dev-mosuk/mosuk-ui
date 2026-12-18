```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsl(220, 70%, 50%)')}>
      <ColorSlider channel='lightness' colorSpace='hsl' orientation='vertical' className='h-48'>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```