import { Image as Component } from '@/components/Image/components/Image';
import type { ImageProps as ComponentProps } from '@/components/Image/components/Image';
import { ImageFallback } from '@/components/Image/components/ImageFallback';
import type { ImageFallbackProps } from '@/components/Image/components/ImageFallback';
import { ImageLoader } from '@/components/Image/components/ImageLoader';
import type { ImageLoaderProps } from '@/components/Image/components/ImageLoader';
import { ImageView } from '@/components/Image/components/ImageView';
import type { ImageViewProps } from '@/components/Image/components/ImageView';
import {
  ImageAnimation,
  ImagePress,
  ImageVariant,
} from '@/components/Image/enums/Image.enums';

export const Image = Object.assign(Component, {
  Loader: ImageLoader,
  View: ImageView,
  Fallback: ImageFallback,
  ENUMS: {
    Variant: ImageVariant,
    Animation: ImageAnimation,
    Press: ImagePress,
  },
});

export namespace Image {
  export type Props = ComponentProps;

  export namespace Loader {
    export type Props = ImageLoaderProps;
  }

  export namespace View {
    export type Props<C = 'img'> = ImageViewProps<C>;
  }

  export namespace Fallback {
    export type Props<C = 'span'> = ImageFallbackProps<C>;
  }
}
