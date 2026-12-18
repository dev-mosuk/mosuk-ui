import type { InputGroup } from '@/components/input-group';
import type { Popover } from '@/components/Popover';

export type MultiSelectOpenProps = Omit<Popover.Open.Props<'div'>, 'as'> &
  Pick<InputGroup.Props, 'variant' | 'size'>;
