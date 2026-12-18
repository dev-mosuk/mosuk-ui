import PageAgentsThemingClient from '@/app/overview/theming-for-agents/page.client';

export async function generateMetadata() {
  return {
    title: `Theming`,
    description: `Тема и CSS-слои @mosuk/ui.`,
  };
}

export default function PageAgentsTheming() {
  return <PageAgentsThemingClient />;
}
