import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import type { YMapMarkerProps } from '@yandex/ymaps3-types';
import React, { useContext, type ReactNode } from 'react';

export type YandexMapMarkerProps = YMapMarkerProps & {
  children?: ReactNode;
};

export function YandexMapMarker({
  coordinates,
  children,
  ...rest
}: YandexMapMarkerProps) {
  const context = useContext(YandexMapContext);

  if (!context || !context.api) {
    return null;
  }

  const { YMapMarker } = context.api;

  return (
    <YMapMarker coordinates={coordinates} {...rest}>
      {children}
    </YMapMarker>
  );
}