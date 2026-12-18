import { Select as Component } from '@/components/Select/components/component';
import type { SelectProps } from '@/components/Select/components/component.interface';
import { SelectInput } from '@/components/Select/components/input/component';
import type { SelectInputProps } from '@/components/Select/components/input/component.interface';
import { SelectOpen } from '@/components/Select/components/open/component';
import type { SelectOpenProps } from '@/components/Select/components/open/component.interface';
import { SelectOverviewPopup } from '@/components/Select/components/overview-popup/component';
import type { SelectOverviewPopupProps } from '@/components/Select/components/overview-popup/component.interface';
import { SelectOverview } from '@/components/Select/components/overview/component';
import type { SelectOverviewProps } from '@/components/Select/components/overview/component.interface';
import { SelectMode } from '@/components/Select/enums/component.enums';
import { useSelect as BaseUseSelect } from '@/components/Select/hooks/hook';
import type { UseSelectProps } from '@/components/Select/hooks/hook.interface';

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
