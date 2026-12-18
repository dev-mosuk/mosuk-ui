import { YandexMapControlsZoomMinus } from '@/blocks/YandexMap/components/YandexMapControlsZoomMinus';
import { YandexMapControlsZoomPlus } from '@/blocks/YandexMap/components/YandexMapControlsZoomPlus';
import styles from '@/blocks/YandexMap/styles/styles.module.css';
import { YandexMapContext } from '@/providers/YandexMap/contexts/YandexMap.context';
import classNames from 'classnames';
import React, { useContext } from 'react';

export type YandexMapControlsZoomProps = {
  position?:
    | 'right'
    | 'left'
    | 'top'
    | 'bottom'
    | 'top left'
    | 'top right'
    | 'bottom left'
    | 'bottom right';
};

export function YandexMapControlsZoom(props: YandexMapControlsZoomProps = {}) {
  const context = useContext(YandexMapContext);
  if (!context?.api) {
    return null;
  }

  const { YMapControl } = context.api;
  const position = props.position ?? 'right';

  if (!YMapControl) {
    return null;
  }

  return (
    <div
      className={classNames(
        'mosuk-yandex-map-controls',
        styles.controls,
      )}
      data-position={position}
    >
      <YMapControl transparent>
        <YandexMapControlsZoomPlus />
      </YMapControl>

      <YMapControl transparent>
        <YandexMapControlsZoomMinus />
      </YMapControl>
    </div>
  );
}