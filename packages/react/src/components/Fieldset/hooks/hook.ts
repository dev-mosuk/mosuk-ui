import { useFieldsetProps } from '@/components/Fieldset/hooks/hook.interface';
import { FieldsetContext } from '@/components/Fieldset/contexts/context';
import { useContext } from 'react';

export function useFieldset(): useFieldsetProps {
  const context = useContext(FieldsetContext);

  if (!context) {
    throw new Error('useFieldset must be used within <FieldsetContext>');
  }

  return {
    ...context,
  };
}
