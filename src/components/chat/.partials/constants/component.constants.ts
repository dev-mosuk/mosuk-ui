import type { ChatComposerDocument } from '@/components/chat/.partials/components/composer/component.interface';
import { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import type { ChatMessageStatus } from '@/components/chat/.partials/components/message/component.enums';
import { ChatMessageVariant } from '@/components/chat/.partials/components/message/component.enums';
import type { ChatMessageSide } from '@/components/chat/.partials/components/message/component.interface';
import { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';

export const CHAT_COMPOSER_DEFAULT_VALUE: ChatComposerDocument = [];
export const CHAT_COMPOSER_DEFAULT_IS_DISABLED = false;
export const CHAT_COMPOSER_DEFAULT_IS_PENDING = false;
export const CHAT_VIEWPORT_DEFAULT_HAS_MORE = false;
export const CHAT_VIEWPORT_DEFAULT_IS_LOADING = false;

export const CHAT_MESSAGE_DEFAULT_VARIANT = ChatMessageVariant.Bubble;
export const CHAT_MESSAGE_DEFAULT_SIDE: ChatMessageSide = 'start';
export const CHAT_MESSAGE_DEFAULT_STATUS: ChatMessageStatus | null = null;

export const CHAT_REASONING_DEFAULT_STATUS = ChatReasoningStatus.Complete;
export const CHAT_REASONING_LABEL_STREAMING = 'Думаю';
export const CHAT_REASONING_LABEL_STOPPED = 'Остановлено';
export const CHAT_REASONING_LABEL_ERROR = 'Ошибка';
export const CHAT_REASONING_LABEL_COMPLETE = 'Рассуждение';
export const CHAT_REASONING_LABEL_DURATION = 'Думал';

export const CHAT_ACTIONS_COPY_LABEL = 'Копировать';
export const CHAT_ACTIONS_COPIED_LABEL = 'Скопировано';
export const CHAT_ACTIONS_RETRY_LABEL = 'Повторить';
export const CHAT_SCROLL_LABEL = 'К последним';
export const CHAT_SUBMIT_LABEL = 'Отправить';
export const CHAT_STOP_LABEL = 'Стоп';

export const CHAT_TOOL_DEFAULT_STATE = ChatToolState.InputStreaming;
export const CHAT_TOOL_LABEL_INPUT = 'Ввод';
export const CHAT_TOOL_LABEL_RESULT = 'Результат';
export const CHAT_TOOL_LABEL_APPROVE = 'Разрешить';
export const CHAT_TOOL_LABEL_REJECT = 'Отклонить';
export const CHAT_TOOL_GROUP_LABEL = 'Инструменты';

export const CHAT_SOURCES_DEFAULT_MAX_VISIBLE = 4;
export const CHAT_SOURCES_LABEL = 'Источники';
export const CHAT_SOURCES_MORE_LABEL = 'Ещё';
export const CHAT_SOURCES_LESS_LABEL = 'Скрыть';
export const CHAT_SOURCE_DEFAULT_ENABLE_PREVIEW = true;

export const CHAT_MODEL_LABEL = 'Модель';
export const CHAT_MODEL_SEARCH_PLACEHOLDER = 'Поиск модели';
export const CHAT_MODEL_EFFORT_LABEL = 'Усилие';
export const CHAT_MODEL_EMPTY_LABEL = 'Ничего не найдено';

export const CHAT_APPROVAL_SKIP_LABEL = 'Пропустить';
export const CHAT_APPROVAL_CONTINUE_LABEL = 'Продолжить';
export const CHAT_APPROVAL_DISMISS_LABEL = 'Закрыть';
export const CHAT_APPROVAL_CUSTOM_PLACEHOLDER = 'Свой ответ';
export const CHAT_APPROVAL_SKIPPED_LABEL = 'Пропущено';

export const CHAT_EDITOR_SAVE_LABEL = 'Сохранить';
export const CHAT_EDITOR_CANCEL_LABEL = 'Отмена';
export const CHAT_BRANCH_PREVIOUS_LABEL = 'Предыдущая версия';
export const CHAT_BRANCH_NEXT_LABEL = 'Следующая версия';
