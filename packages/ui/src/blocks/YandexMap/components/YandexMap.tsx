import styles from '@/blocks/YandexMap/styles/styles.module.css';
import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import type { YMapProps } from '@yandex/ymaps3-types';
import classNames from 'classnames';
import React, { useContext, type ReactNode } from 'react';

export type YandexMapProps = YMapProps & {
  children?: ReactNode;
};

function mapClassName(className?: string) {
  return classNames(
    'mosuk-yandex-map',
    'group/yandex-map',
    styles.yandexMap,
    className,
  );
}

export function YandexMap({ className, ...rest }: YandexMapProps) {
  const context = useContext(YandexMapContext);

  if (!context) {
    throw new Error('YandexMap должен использоваться внутри YandexMap');
  }

  const { api, isLoading, error } = context;

  if (!api || isLoading || error) {
    return <div className={mapClassName(className)} />;
  }

  const { YMap } = api;

  return (
    <YMap className={mapClassName(className)} {...rest}>
      {rest?.children}
    </YMap>
  );
}