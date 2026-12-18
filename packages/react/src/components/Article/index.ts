import { Article as Component } from '@/components/Article/components/Article';
import type { ArticleProps as ComponentProps } from '@/components/Article/components/Article';
import { ArticleOrientation } from '@/components/Article/enums/Article.enums';

export const Article = Object.assign(Component, {
  ENUMS: {
    Orientation: ArticleOrientation,
  },
});

export namespace Article {
  export type Props<C = 'article'> = ComponentProps<C>;
}
