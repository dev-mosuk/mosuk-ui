import { FieldsetContext, type FieldsetContextProps } from '@/components/Fieldset/contexts/Fieldset.context';
import { useContext } from 'react';

export type UseFieldsetProps = FieldsetContextProps;

export function useFieldset(): UseFieldsetProps {
  const context = useContext(FieldsetContext);

  if (!context) {
    throw new Error('useFieldset must be used within <FieldsetContext>');
  }

  return {
    ...context,
  };
}
