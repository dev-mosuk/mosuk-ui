import {
  CardAnimation,
  CardPress,
  CardVariant,
} from '@/components/Card/enums/component.enums';
import { EmptyButton } from '@/components/Empty/components/button/component';
import type { EmptyButtonProps } from '@/components/Empty/components/button/component.interface';
import { EmptyComment } from '@/components/Empty/components/comment/component';
import type { EmptyCommentProps } from '@/components/Empty/components/comment/component.interface';
import { Empty as BaseEmpty } from '@/components/Empty/components/component';
import type { EmptyProps } from '@/components/Empty/components/component.interface';
import { EmptyIcon } from '@/components/Empty/components/icon/component';
import type { EmptyIconProps } from '@/components/Empty/components/icon/component.interface';
import { EmptySubject } from '@/components/Empty/components/subject/component';
import type { EmptySubjectProps } from '@/components/Empty/components/subject/component.interface';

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
