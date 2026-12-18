import { Section as Component } from '@/components/Section/components/Section';
import { SectionProps } from '@/components/Section/components/Section';

export const Section = Object.assign(Component, {});

export namespace Section {
  export type Props<C = 'section'> = SectionProps<C>;
}
