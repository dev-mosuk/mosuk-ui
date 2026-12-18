import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import type { YMapDefaultSchemeLayerProps } from '@yandex/ymaps3-types';
import React, { useContext } from 'react';

export type YandexMapDefaultSchemeLayerProps = YMapDefaultSchemeLayerProps;

export function YandexMapDefaultSchemeLayer(
  props: YandexMapDefaultSchemeLayerProps,
) {
  const context = useContext(YandexMapContext);

  if (!context || !context.api) {
    return null;
  }

  const { YMapDefaultSchemeLayer } = context.api;

  return <YMapDefaultSchemeLayer {...props} />;
}