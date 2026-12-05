import { Chat as Component } from '@/components/chat/.partials/components/component';
import { ChatProps } from '@/components/chat/.partials/components/component.interface';
import { ChatComposerButton } from '@/components/chat/.partials/components/composer-button/component';
import { ChatComposerButtonProps } from '@/components/chat/.partials/components/composer-button/component.interface';
import { ChatComposerChip } from '@/components/chat/.partials/components/composer-chip/component';
import { ChatComposerChipProps } from '@/components/chat/.partials/components/composer-chip/component.interface';
import { ChatComposerInput } from '@/components/chat/.partials/components/composer-input/component';
import { ChatComposerInputProps } from '@/components/chat/.partials/components/composer-input/component.interface';
import { ChatComposer } from '@/components/chat/.partials/components/composer/component';
import {
  ChatComposerChipSegment,
  ChatComposerDocument,
  ChatComposerInsertChip,
  ChatComposerProps,
  ChatComposerSegment,
  ChatComposerTextSegment,
} from '@/components/chat/.partials/components/composer/component.interface';
import { ChatMessageAvatar } from '@/components/chat/.partials/components/message-avatar/component';
import { ChatMessageAvatarProps } from '@/components/chat/.partials/components/message-avatar/component.interface';
import { ChatMessageFile } from '@/components/chat/.partials/components/message-file/component';
import { ChatMessageFileProps } from '@/components/chat/.partials/components/message-file/component.interface';
import { ChatMessageImage } from '@/components/chat/.partials/components/message-image/component';
import { ChatMessageImageProps } from '@/components/chat/.partials/components/message-image/component.interface';
import { ChatMessage } from '@/components/chat/.partials/components/message/component';
import { ChatMessageStatus } from '@/components/chat/.partials/components/message/component.enums';
import { ChatMessageProps } from '@/components/chat/.partials/components/message/component.interface';
import { ChatSeparator } from '@/components/chat/.partials/components/separator/component';
import { ChatSeparatorProps } from '@/components/chat/.partials/components/separator/component.interface';
import { ChatViewport } from '@/components/chat/.partials/components/viewport/component';
import { ChatViewportProps } from '@/components/chat/.partials/components/viewport/component.interface';
import { useChat as useChatHook } from '@/components/chat/.partials/hooks/hook';
import type { UseChatProps } from '@/components/chat/.partials/hooks/hook.interface';

export const useChat = useChatHook;

export namespace useChat {
  export type Props = UseChatProps;
}

export const Chat = Object.assign(Component, {
  Viewport: Object.assign(ChatViewport, {
    Separator: ChatSeparator,
    Message: Object.assign(ChatMessage, {
      Avatar: ChatMessageAvatar,
      Image: ChatMessageImage,
      File: ChatMessageFile,
      ENUMS: {
        Status: ChatMessageStatus,
      },
    }),
  }),
  Composer: Object.assign(ChatComposer, {
    Input: ChatComposerInput,
    Button: ChatComposerButton,
    Chip: ChatComposerChip,
  }),
});

export namespace Chat {
  export type Props = ChatProps;

  export namespace Viewport {
    export type Props = ChatViewportProps;

    export namespace Separator {
      export type Props = ChatSeparatorProps;
    }

    export namespace Message {
      export type Props = ChatMessageProps;

      export namespace Avatar {
        export type Props = ChatMessageAvatarProps;
      }

      export namespace Image {
        export type Props = ChatMessageImageProps;
      }

      export namespace File {
        export type Props = ChatMessageFileProps;
      }

      export namespace ENUMS {
        export type Status = ChatMessageStatus;
      }
    }
  }

  export namespace Composer {
    export type Props = ChatComposerProps;
    export type Document = ChatComposerDocument;
    export type Segment = ChatComposerSegment;
    export type TextSegment = ChatComposerTextSegment;
    export type ChipSegment = ChatComposerChipSegment;
    export type InsertChip = ChatComposerInsertChip;

    export namespace Input {
      export type Props = ChatComposerInputProps;
    }

    export namespace Button {
      export type Props<C = 'button'> = ChatComposerButtonProps<C>;
    }

    export namespace Chip {
      export type Props = ChatComposerChipProps;
    }
  }
}
