import type { ColorSpace } from 'react-stately/Color';

const CHANNEL_TO_REQUIRED_COLORSPACE: Partial<Record<string, ColorSpace>> = {
  red: 'rgb',
  green: 'rgb',
  blue: 'rgb',
  lightness: 'hsl',
  brightness: 'hsb',
};

const HSL_HSB_ONLY_CHANNELS = new Set(['hue', 'saturation']);

function warnInDev(message: string) {
  if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
    console.warn(message);
  }
}

export function getValidColorSpace(
  channel: string,
  colorSpace?: ColorSpace,
): ColorSpace | undefined {
  const requiredSpace = CHANNEL_TO_REQUIRED_COLORSPACE[channel];

  if (requiredSpace) {
    if (colorSpace && colorSpace !== requiredSpace) {
      warnInDev(
        `[@mosuk/ui ColorSlider] Invalid combination: channel="${channel}" requires colorSpace="${requiredSpace}", ` +
          `but received colorSpace="${colorSpace}". Auto-correcting to "${requiredSpace}".`,
      );
    }

    return requiredSpace;
  }

  if (HSL_HSB_ONLY_CHANNELS.has(channel)) {
    if (colorSpace === 'rgb') {
      warnInDev(
        `[@mosuk/ui ColorSlider] Invalid combination: channel="${channel}" is not available in RGB color space. ` +
          `Use colorSpace="hsl" or colorSpace="hsb" instead. Auto-correcting to "hsl".`,
      );

      return 'hsl';
    }

    // Hex/RGB values from ColorPicker have no hue channel until we pick a space.
    return colorSpace === 'hsb' ? 'hsb' : 'hsl';
  }

  return colorSpace;
}
