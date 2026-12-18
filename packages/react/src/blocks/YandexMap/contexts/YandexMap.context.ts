import { createContext } from 'react';

export type YMapZoomContextProps = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  zoom?: number;
  min?: number;
  max?: number;
};

export const YMapZoomContext = createContext<YMapZoomContextProps | null>(null);