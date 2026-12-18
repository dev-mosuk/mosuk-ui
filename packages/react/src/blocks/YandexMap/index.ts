import { YandexMap as Component } from '@/blocks/YandexMap/components/YandexMap';
import type { YandexMapProps } from '@/blocks/YandexMap/components/YandexMap';
import { YandexMapControlsZoomMinus } from '@/blocks/YandexMap/components/YandexMapControlsZoomMinus';
import type { YandexMapControlsZoomMinusProps } from '@/blocks/YandexMap/components/YandexMapControlsZoomMinus';
import { YandexMapControlsZoomPlus } from '@/blocks/YandexMap/components/YandexMapControlsZoomPlus';
import type { YandexMapControlsZoomPlusProps } from '@/blocks/YandexMap/components/YandexMapControlsZoomPlus';
import type { YandexMapControlsZoomProps } from '@/blocks/YandexMap/components/YandexMapControlsZoom';
import { YandexMapDefaultFeaturesLayer } from '@/blocks/YandexMap/components/YandexMapDefaultFeaturesLayer';
import type { YandexMapDefaultFeaturesLayerProps } from '@/blocks/YandexMap/components/YandexMapDefaultFeaturesLayer';
import { YandexMapDefaultSchemeLayer } from '@/blocks/YandexMap/components/YandexMapDefaultSchemeLayer';
import type { YandexMapDefaultSchemeLayerProps } from '@/blocks/YandexMap/components/YandexMapDefaultSchemeLayer';
import { YandexMapFeature } from '@/blocks/YandexMap/components/YandexMapFeature';
import type { YandexMapFeatureProps } from '@/blocks/YandexMap/components/YandexMapFeature';
import { YandexMapMarker } from '@/blocks/YandexMap/components/YandexMapMarker';
import type { YandexMapMarkerProps } from '@/blocks/YandexMap/components/YandexMapMarker';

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