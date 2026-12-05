import type {
  ChatComposerModel,
  ChatComposerModelEffort,
} from '@/components/chat/.partials/components/composer-model/component.interface';

export interface ChatModelContextProps {
  models: ChatComposerModel[];
  query: string;
  setQuery: (query: string) => void;
  value: string | null;
  select: (id: string) => void;
  effort: string | null;
  setEffort: (id: string) => void;
  selected: ChatComposerModel | null;
  efforts: ChatComposerModelEffort[];
}
