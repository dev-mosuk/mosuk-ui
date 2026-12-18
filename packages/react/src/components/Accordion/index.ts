import { Accordion as BaseAccordion } from '@/components/Accordion/components/Accordion';
import type { AccordionProps } from '@/components/Accordion/components/Accordion';
import { AccordionContent as BaseAccordionContent } from '@/components/Accordion/components/AccordionContent';
import type { AccordionContentProps } from '@/components/Accordion/components/AccordionContent';
import { AccordionHeader as BaseAccordionHeader } from '@/components/Accordion/components/AccordionHeader';
import type { AccordionHeaderProps } from '@/components/Accordion/components/AccordionHeader';
import { AccordionItem as BaseAccordionItem } from '@/components/Accordion/components/AccordionItem';
import type { AccordionItemProps } from '@/components/Accordion/components/AccordionItem';
import { AccordionContentVariant } from '@/components/Accordion/enums/Accordion.enums';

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