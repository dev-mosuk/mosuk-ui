import { InputGroupContext } from '@/components/InputGroup/contexts/InputGroup.context';
import type { InputGroupContextProps } from '@/components/InputGroup/contexts/InputGroup.context';
import { useContext } from 'react';

export function useInputGroup(): InputGroupContextProps {
  const context = useContext(InputGroupContext);

  if (!context) {
    throw new Error('useInputGroup must be used within <InputGroup>');
  }

  return context;
}
