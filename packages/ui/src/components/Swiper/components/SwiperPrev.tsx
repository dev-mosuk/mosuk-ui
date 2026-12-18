'use client';

import styles from '@/components/Swiper/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import { ChevronLeft } from 'lucide-react';
import React, {
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
  useEffect,
  useState,
} from 'react';
import { useSwiper } from 'swiper/react';

export type SwiperPrevProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: MouseEventHandler<any>;
  type?: string;
} & Omit<
  PropsOf<C>,
  | 'as'
  | 'ref'
  | 'disabled'
  | 'className'
  | 'style'
  | 'children'
  | 'onClick'
  | 'type'
>;

export function SwiperPrev<C = 'button'>({
  as,
  ref,
  isDisabled,
  className,
  children,
  onClick,
  ...rest
}: SwiperPrevProps<C>) {
  const swiper = useSwiper();
  const [isLocked, setIsLocked] = useState(() => swiper.isBeginning);
  const Component = (as ?? 'button') as ElementType;
  const isNativeButton = !as || as === 'button';
  const locked = Boolean(isDisabled || isLocked);

  useEffect(() => {
    const sync = () => setIsLocked(swiper.isBeginning);

    sync();
    swiper.on('slideChange', sync);
    swiper.on('reachBeginning', sync);
    swiper.on('fromEdge', sync);
    swiper.on('lock', sync);
    swiper.on('unlock', sync);

    return () => {
      swiper.off('slideChange', sync);
      swiper.off('reachBeginning', sync);
      swiper.off('fromEdge', sync);
      swiper.off('lock', sync);
      swiper.off('unlock', sync);
    };
  }, [swiper]);

  return (
    <Component
      {...rest}
      ref={ref}
      type={isNativeButton ? 'button' : rest.type}
      disabled={locked}
      data-disabled={locked || undefined}
      data-locked={isLocked || undefined}
      aria-disabled={locked || undefined}
      className={classNames('mosuk-swiper-prev', styles.prev, className)}
      onClick={(event: MouseEvent<HTMLElement>) => {
        onClick?.(event);
        if (event.defaultPrevented || locked) {
          return;
        }

        swiper.slidePrev();
      }}
    >
      {children ?? <ChevronLeft aria-hidden strokeWidth={1.5} />}
    </Component>
  );
}