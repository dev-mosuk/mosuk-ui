import type { Color } from 'react-stately/Color';

export function getColorLuminance(color: Color): number {
  const red = color.getChannelValue('red');
  const green = color.getChannelValue('green');
  const blue = color.getChannelValue('blue');

  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
}
