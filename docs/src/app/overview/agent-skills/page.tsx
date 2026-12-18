import PageAgentsSkillsClient from '@/app/overview/agent-skills/page.client';

export async function generateMetadata() {
  return {
    title: `Agent Skills`,
    description: `Как агентам пользоваться guides и MCP @mosuk/ui.`,
  };
}

export default function PageAgentsSkills() {
  return <PageAgentsSkillsClient />;
}
