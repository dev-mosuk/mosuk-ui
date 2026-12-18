import { Article as Component } from '@/components/Article/components/component';
import type { ArticleProps as ComponentProps } from '@/components/Article/components/component.interface';
import { ArticleOrientation } from '@/components/Article/enums/component.enums';

export const Article = Object.assign(Component, {
  ENUMS: {
    Orientation: ArticleOrientation,
  },
});

export namespace Article {
  export type Props<C = 'article'> = ComponentProps<C>;
}
