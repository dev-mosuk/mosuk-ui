import { Accordion as BaseAccordion } from '@/components/Accordion/components/component';
import type { AccordionProps } from '@/components/Accordion/components/component.interface';
import { AccordionContent as BaseAccordionContent } from '@/components/Accordion/components/content/component';
import type { AccordionContentProps } from '@/components/Accordion/components/content/component.interface';
import { AccordionHeader as BaseAccordionHeader } from '@/components/Accordion/components/header/component';
import type { AccordionHeaderProps } from '@/components/Accordion/components/header/component.interface';
import { AccordionItem as BaseAccordionItem } from '@/components/Accordion/components/item/component';
import type { AccordionItemProps } from '@/components/Accordion/components/item/component.interface';
import { AccordionContentVariant } from '@/components/Accordion/enums/component.enums';

export const Accordion = Object.assign(BaseAccordion, {
  Item: BaseAccordionItem,
  Header: BaseAccordionHeader,
  Content: Object.assign(BaseAccordionContent, {
    ENUMS: {
      Variant: AccordionContentVariant,
    },
  }),
});

export namespace Accordion {
  export type Props = AccordionProps;

  export namespace Item {
    export type Props = AccordionItemProps;
  }

  export namespace Header {
    export type Props = AccordionHeaderProps;
  }

  export namespace Content {
    export type Props = AccordionContentProps;
  }
}
