import { useFieldsetProps } from '@/components/fieldset/.partials/hooks/hook.interface';
import { FieldsetContext } from '@/components/fieldset/.partials/contexts/context';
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
