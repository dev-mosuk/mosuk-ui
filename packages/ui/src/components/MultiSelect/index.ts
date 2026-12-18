import { MultiSelectChip } from '@/components/MultiSelect/components/MultiSelectChip';
import type { MultiSelectChipProps } from '@/components/MultiSelect/components/MultiSelectChip';
import { MultiSelectChips } from '@/components/MultiSelect/components/MultiSelectChips';
import type { MultiSelectChipsProps } from '@/components/MultiSelect/components/MultiSelectChips';
import { MultiSelect as Component } from '@/components/MultiSelect/components/MultiSelect';
import type { MultiSelectProps } from '@/components/MultiSelect/components/MultiSelect';
import { MultiSelectInput } from '@/components/MultiSelect/components/MultiSelectInput';
import type { MultiSelectInputProps } from '@/components/MultiSelect/components/MultiSelectInput';
import { MultiSelectOpen } from '@/components/MultiSelect/components/MultiSelectOpen';
import type { MultiSelectOpenProps } from '@/components/MultiSelect/components/MultiSelectOpen';
import { MultiSelectOverviewPopup } from '@/components/MultiSelect/components/MultiSelectOverviewPopup';
import type { MultiSelectOverviewPopupProps } from '@/components/MultiSelect/components/MultiSelectOverviewPopup';
import { MultiSelectOverview } from '@/components/MultiSelect/components/MultiSelectOverview';
import type { MultiSelectOverviewProps } from '@/components/MultiSelect/components/MultiSelectOverview';
import { useMultiSelect as BaseUseMultiSelect } from '@/components/MultiSelect/hooks/useMultiSelect.hook';
import type { UseMultiSelectProps } from '@/components/MultiSelect/hooks/useMultiSelect.hook';

export const MultiSelect = Object.assign(Component, {
  Open: MultiSelectOpen,
  Input: MultiSelectInput,
  Chips: Object.assign(MultiSelectChips, {
    Chip: MultiSelectChip,
  }),
  Overview: Object.assign(MultiSelectOverview, {
    Popup: MultiSelectOverviewPopup,
  }),
});

export namespace MultiSelect {
  export type Props = MultiSelectProps;

  export namespace Open {
    export type Props = MultiSelectOpenProps;
  }

  export namespace Input {
    export type Props = MultiSelectInputProps;
  }

  export namespace Chips {
    export type Props = MultiSelectChipsProps;

    export namespace Chip {
      export type Props = MultiSelectChipProps;
    }
  }

  export namespace Overview {
    export type Props = MultiSelectOverviewProps;

    export namespace Popup {
      export type Props = MultiSelectOverviewPopupProps;
    }
  }
}

export const useMultiSelect = BaseUseMultiSelect;

export namespace useMultiSelect {
  export type Props = UseMultiSelectProps;
}