import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

class ResizeObserverStub {
  observe() {}

  unobserve() {}

  disconnect() {}
}

function installTestGlobals() {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);

  if (
    typeof globalThis.PointerEvent === 'undefined' &&
    typeof globalThis.MouseEvent !== 'undefined'
  ) {
    class PointerEventStub extends MouseEvent {
      constructor(type: string, init?: PointerEventInit) {
        super(type, init);
      }
    }

    vi.stubGlobal('PointerEvent', PointerEventStub);
  }
}

beforeEach(() => {
  installTestGlobals();
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});