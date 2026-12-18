import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import type { YMapFeatureProps } from '@yandex/ymaps3-types';
import React, { useContext, type ReactNode } from 'react';

export type YandexMapFeatureProps = YMapFeatureProps & {
  children?: ReactNode;
};

export function YandexMapFeature({ ...rest }: YandexMapFeatureProps) {
  const context = useContext(YandexMapContext);

  if (!context || !context.api) {
    return null;
  }

  const { YMapFeature } = context.api;

  return <YMapFeature {...rest}>{rest?.children}</YMapFeature>;
}