import { MultiSelectChip } from '@/components/multi-select/.partials/components/chip/component';
import type { MultiSelectChipProps } from '@/components/multi-select/.partials/components/chip/component.interface';
import { MultiSelectChips } from '@/components/multi-select/.partials/components/chips/component';
import type { MultiSelectChipsProps } from '@/components/multi-select/.partials/components/chips/component.interface';
import { MultiSelect as Component } from '@/components/multi-select/.partials/components/component';
import type { MultiSelectProps } from '@/components/multi-select/.partials/components/component.interface';
import { MultiSelectInput } from '@/components/multi-select/.partials/components/input/component';
import type { MultiSelectInputProps } from '@/components/multi-select/.partials/components/input/component.interface';
import { MultiSelectOpen } from '@/components/multi-select/.partials/components/open/component';
import type { MultiSelectOpenProps } from '@/components/multi-select/.partials/components/open/component.interface';
import { MultiSelectOverviewPopup } from '@/components/multi-select/.partials/components/overview-popup/component';
import type { MultiSelectOverviewPopupProps } from '@/components/multi-select/.partials/components/overview-popup/component.interface';
import { MultiSelectOverview } from '@/components/multi-select/.partials/components/overview/component';
import type { MultiSelectOverviewProps } from '@/components/multi-select/.partials/components/overview/component.interface';
import { useMultiSelect as BaseUseMultiSelect } from '@/components/multi-select/.partials/hooks/hook';
import type { UseMultiSelectProps } from '@/components/multi-select/.partials/hooks/hook.interface';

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
