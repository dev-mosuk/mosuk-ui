'use client';

import { RecipeCard } from '@/shared/app/components/RecipeCard';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageScrollShadowRecipes() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='recipes' className='scroll-mt-14'>
        Recipes
      </Typography>
      <RecipeCard
        href='/recipes/app-shell'
        title='App shell'
        description='Длинный список nav и aside внутри ScrollShadow в Resizable panes.'
      />
    </Section>
  );
}
