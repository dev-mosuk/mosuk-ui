import { YandexMap as Component } from '@/blocks/YandexMap/components/component';
import type { YandexMapProps } from '@/blocks/YandexMap/components/component.interface';
import { YandexMapControlsZoomMinus } from '@/blocks/YandexMap/components/controls-zoom-minus/component';
import type { YandexMapControlsZoomMinusProps } from '@/blocks/YandexMap/components/controls-zoom-minus/component.interface';
import { YandexMapControlsZoomPlus } from '@/blocks/YandexMap/components/controls-zoom-plus/component';
import type { YandexMapControlsZoomPlusProps } from '@/blocks/YandexMap/components/controls-zoom-plus/component.interface';
import type { YandexMapControlsZoomProps } from '@/blocks/YandexMap/components/controls-zoom/component.interface';
import { YandexMapDefaultFeaturesLayer } from '@/blocks/YandexMap/components/default-features-layer/component';
import type { YandexMapDefaultFeaturesLayerProps } from '@/blocks/YandexMap/components/default-features-layer/component.interface';
import { YandexMapDefaultSchemeLayer } from '@/blocks/YandexMap/components/default-scheme-layer/component';
import type { YandexMapDefaultSchemeLayerProps } from '@/blocks/YandexMap/components/default-scheme-layer/component.interface';
import { YandexMapFeature } from '@/blocks/YandexMap/components/feature/component';
import type { YandexMapFeatureProps } from '@/blocks/YandexMap/components/feature/component.interface';
import { YandexMapMarker } from '@/blocks/YandexMap/components/marker/component';
import type { YandexMapMarkerProps } from '@/blocks/YandexMap/components/marker/component.interface';

export const YandexMap = Object.assign(Component, {
  Default: {
    Scheme: {
      Layer: YandexMapDefaultSchemeLayer,
    },
    Features: {
      Layer: YandexMapDefaultFeaturesLayer,
    },
  },
  Controls: {
    Zoom: {
      Plus: YandexMapControlsZoomPlus,
      Minus: YandexMapControlsZoomMinus,
    },
  },
  Marker: YandexMapMarker,
  Feature: YandexMapFeature,
});

export namespace YandexMap {
  export type Props = YandexMapProps;

  export namespace Default {
    export namespace Scheme {
      export namespace Layer {
        export type Props = YandexMapDefaultSchemeLayerProps;
      }
    }

    export namespace Features {
      export namespace Layer {
        export type Props = YandexMapDefaultFeaturesLayerProps;
      }
    }
  }

  export namespace Controls {
    export namespace Zoom {
      export type Props = YandexMapControlsZoomProps;

      export namespace Plus {
        export type Props = YandexMapControlsZoomPlusProps;
      }

      export namespace Minus {
        export type Props = YandexMapControlsZoomMinusProps;
      }
    }
  }

  export namespace Marker {
    export type Props = YandexMapMarkerProps;
  }

  export namespace Feature {
    export type Props = YandexMapFeatureProps;
  }
}
