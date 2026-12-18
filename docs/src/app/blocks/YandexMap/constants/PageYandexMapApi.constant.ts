import type { ApiItem } from '@/shared/app/components/Api';

export const PageYandexMapApiRootConstants: ApiItem[] = [
  {
    name: 'location',
    typeSummary: 'object',
    type: 'YMapLocationRequest',
    description: 'Центр и zoom карты. Обязателен.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень карты.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Слои и контролы: Default.Scheme.Layer, Default.Features.Layer, Marker, Feature, Controls.Zoom.',
  },
  {
    name: '...YMapProps',
    typeSummary: 'object',
    type: 'YMapProps (@yandex/ymaps3-types)',
    description: 'Остальные пропсы JS API Яндекс Карт 3.0.',
  },
];

export const PageYandexMapApiMarkerConstants: ApiItem[] = [
  {
    name: 'coordinates',
    typeSummary: 'array',
    type: 'LngLat',
    description: 'Координаты маркера [lng, lat]. Обязателен.',
  },
  {
    name: 'draggable',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Можно ли перетаскивать маркер.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кастомный контент маркера.',
  },
];

export const PageYandexMapApiFeatureConstants: ApiItem[] = [
  {
    name: 'geometry',
    typeSummary: 'object',
    type: 'YMapFeatureGeometry',
    description: 'Геометрия объекта (Point, LineString, Polygon…). Обязателен.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Дочерний контент feature.',
  },
];

export const PageYandexMapApiZoomPlusConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на кнопку Zoom Plus.',
  },
];

export const PageYandexMapApiZoomMinusConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на кнопку Zoom Minus.',
  },
];
