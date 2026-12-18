export type FieldsetContextProps = {
  id: string;
  setId: (id: string) => void;
  name: string;
  setName: (name: string) => void;
};

import { createContext } from 'react';

export const FieldsetContext = createContext<FieldsetContextProps | null>(null);
