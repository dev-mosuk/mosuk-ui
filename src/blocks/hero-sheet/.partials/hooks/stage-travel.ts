import {
  HERO_SHEET_SHEET_MARKER,
  isHeroSheetHorizontal,
} from '@/blocks/hero-sheet/.partials/constants/component.constants';
import type { HeroSheetDirection } from '@/blocks/hero-sheet/.partials/enums/component.enums';
import { useLatest } from '@/blocks/hero-sheet/.partials/utils/util';
import { type RefObject, useCallback, useEffect, useRef } from 'react';

type UseStageTravelOptions = {
  stageRef: RefObject<HTMLDivElement | null>;
  rootRef: RefObject<HTMLDivElement | null>;
  direction: HeroSheetDirection | `${HeroSheetDirection}`;
  shouldIgnore: () => boolean;
  onMeasured: (travel: number, coverStart: number) => void;
};

export function useStageTravel({
  stageRef,
  rootRef,
  direction,
  shouldIgnore,
  onMeasured,
}: UseStageTravelOptions) {
  const travelRef = useRef(1);
  const coverStartRef = useRef(0);
  const measuredRef = useRef(false);
  const directionRef = useLatest(direction);
  const shouldIgnoreRef = useLatest(shouldIgnore);
  const onMeasuredRef = useLatest(onMeasured);

  const measureTravel = useCallback(() => {
    const stage = stageRef.current;
    const root = rootRef.current;

    if (!stage || !root) {
      return travelRef.current;
    }

    const stageSize = Math.max(
      isHeroSheetHorizontal(directionRef.current)
        ? stage.offsetWidth
        : stage.offsetHeight,
      1,
    );

    const probe = document.createElement('div');

    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText =
      'position:absolute;width:0;height:var(--hero-sheet-overlap);pointer-events:none;visibility:hidden';
    root.appendChild(probe);

    const overlap = Math.max(probe.offsetHeight, 0);

    root.removeChild(probe);

    const viewport = isHeroSheetHorizontal(directionRef.current)
      ? root.clientWidth
      : window.innerHeight;

    const coverStart = viewport > 0 ? Math.max(0, stageSize - viewport) : 0;

    if (viewport > 0) {
      root.style.setProperty('--hero-sheet-stick', `${-coverStart}px`);
    }

    const heroTravel = Math.max(stageSize - overlap, 1);
    const heroCover = Math.max(heroTravel - coverStart, 1);
    const content = root.querySelector<HTMLElement>(
      `[${HERO_SHEET_SHEET_MARKER}]`,
    );
    const contentSize = content
      ? isHeroSheetHorizontal(directionRef.current)
        ? content.offsetWidth
        : content.offsetHeight
      : 0;
    const openSpan =
      contentSize > 0 && stageSize > contentSize ? contentSize : heroCover;

    coverStartRef.current = coverStart;
    travelRef.current = Math.max(coverStart + openSpan, 1);
    measuredRef.current = true;

    return travelRef.current;
  }, [directionRef, rootRef, stageRef]);

  const getTravelSize = useCallback(() => {
    if (!measuredRef.current) {
      return measureTravel();
    }

    return travelRef.current;
  }, [measureTravel]);

  const getCoverStart = useCallback(() => {
    if (!measuredRef.current) {
      measureTravel();
    }

    return coverStartRef.current;
  }, [measureTravel]);

  useEffect(() => {
    let observer: ResizeObserver | null = null;
    let raf = 0;

    const attach = () => {
      const stage = stageRef.current;

      if (!stage) {
        raf = requestAnimationFrame(attach);

        return;
      }

      measureTravel();
      observer = new ResizeObserver(() => {
        if (shouldIgnoreRef.current()) {
          return;
        }

        measureTravel();
        onMeasuredRef.current(travelRef.current, coverStartRef.current);
      });
      observer.observe(stage);

      const content = rootRef.current?.querySelector<HTMLElement>(
        `[${HERO_SHEET_SHEET_MARKER}]`,
      );

      if (content) {
        observer.observe(content);
      }
    };

    const handleResize = () => {
      if (shouldIgnoreRef.current()) {
        return;
      }

      measureTravel();
      onMeasuredRef.current(travelRef.current, coverStartRef.current);
    };

    attach();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [measureTravel, onMeasuredRef, shouldIgnoreRef, stageRef]);

  return { getTravelSize, getCoverStart };
}
