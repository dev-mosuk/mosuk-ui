import {
  CardAnimation,
  CardPress,
  CardVariant,
} from '@/components/Card/enums/Card.enums';
import { EmptyButton } from '@/components/Empty/components/EmptyButton';
import type { EmptyButtonProps } from '@/components/Empty/components/EmptyButton';
import { EmptyComment } from '@/components/Empty/components/EmptyComment';
import type { EmptyCommentProps } from '@/components/Empty/components/EmptyComment';
import { Empty as BaseEmpty } from '@/components/Empty/components/Empty';
import type { EmptyProps } from '@/components/Empty/components/Empty';
import { EmptyIcon } from '@/components/Empty/components/EmptyIcon';
import type { EmptyIconProps } from '@/components/Empty/components/EmptyIcon';
import { EmptySubject } from '@/components/Empty/components/EmptySubject';
import type { EmptySubjectProps } from '@/components/Empty/components/EmptySubject';

export const Empty = Object.assign(BaseEmpty, {
  Icon: EmptyIcon,
  Subject: EmptySubject,
  Comment: EmptyComment,
  Button: EmptyButton,
  ENUMS: {
    Variant: CardVariant,
    Animation: CardAnimation,
    Press: CardPress,
  },
});

export namespace Empty {
  export type Props<C = 'section'> = EmptyProps<C>;

  export namespace Icon {
    export type Props = EmptyIconProps;
  }

  export namespace Subject {
    export type Props<C = 'p'> = EmptySubjectProps<C>;
  }

  export namespace Comment {
    export type Props<C = 'p'> = EmptyCommentProps<C>;
  }

  export namespace Button {
    export type Props<C = 'button'> = EmptyButtonProps<C>;
  }
}
