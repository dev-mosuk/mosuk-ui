import { Card as Component } from '@/components/Card/components/Card';
import type { CardProps } from '@/components/Card/components/Card';
import {
  CardAnimation,
  CardPress,
  CardVariant,
} from '@/components/Card/enums/Card.enums';

export const Card = Object.assign(Component, {
  ENUMS: {
    Variant: CardVariant,
    Animation: CardAnimation,
    Press: CardPress,
  },
});

export namespace Card {
  export type Props<C = 'div'> = CardProps<C>;
}
