import { MultiSelectChip } from '@/components/MultiSelect/components/chip/component';
import type { MultiSelectChipProps } from '@/components/MultiSelect/components/chip/component.interface';
import { MultiSelectChips } from '@/components/MultiSelect/components/chips/component';
import type { MultiSelectChipsProps } from '@/components/MultiSelect/components/chips/component.interface';
import { MultiSelect as Component } from '@/components/MultiSelect/components/component';
import type { MultiSelectProps } from '@/components/MultiSelect/components/component.interface';
import { MultiSelectInput } from '@/components/MultiSelect/components/input/component';
import type { MultiSelectInputProps } from '@/components/MultiSelect/components/input/component.interface';
import { MultiSelectOpen } from '@/components/MultiSelect/components/open/component';
import type { MultiSelectOpenProps } from '@/components/MultiSelect/components/open/component.interface';
import { MultiSelectOverviewPopup } from '@/components/MultiSelect/components/overview-popup/component';
import type { MultiSelectOverviewPopupProps } from '@/components/MultiSelect/components/overview-popup/component.interface';
import { MultiSelectOverview } from '@/components/MultiSelect/components/overview/component';
import type { MultiSelectOverviewProps } from '@/components/MultiSelect/components/overview/component.interface';
import { useMultiSelect as BaseUseMultiSelect } from '@/components/MultiSelect/hooks/hook';
import type { UseMultiSelectProps } from '@/components/MultiSelect/hooks/hook.interface';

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
