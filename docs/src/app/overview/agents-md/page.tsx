import PageAgentsMdClient from '@/app/overview/agents-md/page.client';

export async function generateMetadata() {
  return {
    title: `AGENTS.md`,
    description: `Карта пакета @mosuk/ui для AI-агентов.`,
  };
}

export default function PageAgentsMd() {
  return <PageAgentsMdClient />;
}
