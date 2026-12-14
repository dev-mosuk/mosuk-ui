import type {
  ColorSwatchShape,
  ColorSwatchSize,
} from '@/components/ColorSwatch/enums/ColorSwatch.enums';
import type { ColorSwatchProps as RacColorSwatchProps } from 'react-aria-components/ColorSwatch';

type ColorSwatchOwnProps = {
  size?: ColorSwatchSize | `${ColorSwatchSize}`;
  shape?: ColorSwatchShape | `${ColorSwatchShape}`;
};

export type ColorSwatchProps = ColorSwatchOwnProps &
  Omit<RacColorSwatchProps, 'className'> & {
    className?: RacColorSwatchProps['className'];
  };
