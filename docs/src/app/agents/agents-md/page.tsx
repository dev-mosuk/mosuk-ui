import PageAgentsMdClient from '@/app/agents/agents-md/page.client';

export async function generateMetadata() {
  return {
    title: `AGENTS.md`,
    description: `Карта пакета mosuk-ui для AI-агентов.`,
  };
}

export default function PageAgentsMd() {
  return <PageAgentsMdClient />;
}
