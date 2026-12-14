import type { ColorAreaProps as RacColorAreaProps } from 'react-aria-components/ColorArea';
import type { ColorThumbProps as RacColorThumbProps } from 'react-aria-components/ColorThumb';

type ColorAreaOwnProps = {
  isShowDots?: boolean;
};

export type ColorAreaProps = ColorAreaOwnProps &
  Omit<RacColorAreaProps, 'className'> & {
    className?: RacColorAreaProps['className'];
  };

export type ColorAreaThumbProps = Omit<RacColorThumbProps, 'className'> & {
  className?: RacColorThumbProps['className'];
};
