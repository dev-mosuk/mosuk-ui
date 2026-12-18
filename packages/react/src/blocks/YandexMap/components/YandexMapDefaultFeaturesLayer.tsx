import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import type { YMapDefaultFeaturesLayerProps } from '@yandex/ymaps3-types';
import React, { useContext } from 'react';

export type YandexMapDefaultFeaturesLayerProps = YMapDefaultFeaturesLayerProps;

export function YandexMapDefaultFeaturesLayer(
  props: YandexMapDefaultFeaturesLayerProps,
) {
  const context = useContext(YandexMapContext);

  if (!context || !context.api) {
    return null;
  }

  const { YMapDefaultFeaturesLayer } = context.api;

  return <YMapDefaultFeaturesLayer {...props} />;
}