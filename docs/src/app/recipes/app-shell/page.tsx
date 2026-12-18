import PageRecipeAppShellClient from '@/app/recipes/app-shell/page.client';

export async function generateMetadata() {
  const title = 'App shell';
  const description =
    'Recipe: Resizable + Button + ScrollShadow без бизнес-логики.';

  return { title, description };
}

export default function PageRecipeAppShell() {
  return <PageRecipeAppShellClient />;
}
