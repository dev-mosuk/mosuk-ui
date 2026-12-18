import { Select as Component } from '@/components/Select/components/Select';
import type { SelectProps } from '@/components/Select/components/Select';
import { SelectInput } from '@/components/Select/components/SelectInput';
import type { SelectInputProps } from '@/components/Select/components/SelectInput';
import { SelectOpen } from '@/components/Select/components/SelectOpen';
import type { SelectOpenProps } from '@/components/Select/components/SelectOpen';
import { SelectOverviewPopup } from '@/components/Select/components/SelectOverviewPopup';
import type { SelectOverviewPopupProps } from '@/components/Select/components/SelectOverviewPopup';
import { SelectOverview } from '@/components/Select/components/SelectOverview';
import type { SelectOverviewProps } from '@/components/Select/components/SelectOverview';
import { SelectMode } from '@/components/Select/enums/Select.enums';
import { useSelect as BaseUseSelect } from '@/components/Select/hooks/useSelect.hook';
import type { UseSelectProps } from '@/components/Select/hooks/useSelect.hook';

export const Select = Object.assign(Component, {
  Open: SelectOpen,
  Input: SelectInput,
  Overview: Object.assign(SelectOverview, {
    Popup: SelectOverviewPopup,
  }),
  ENUMS: {
    Mode: SelectMode,
  },
});

export namespace Select {
  export type Props = SelectProps;

  export namespace Open {
    export type Props = SelectOpenProps;
  }

  export namespace Input {
    export type Props = SelectInputProps;
  }

  export namespace Overview {
    export type Props = SelectOverviewProps;

    export namespace Popup {
      export type Props = SelectOverviewPopupProps;
    }
  }
}

export const useSelect = BaseUseSelect;

export namespace useSelect {
  export type Props = UseSelectProps;
}