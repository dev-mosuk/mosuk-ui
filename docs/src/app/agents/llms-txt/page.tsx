import PageAgentsLlmsTxtClient from '@/app/agents/llms-txt/page.client';

export async function generateMetadata() {
  const title = `LLMs.txt`;
  const description = `Оглавление mosuk-ui для LLM: /llms.txt и /llms-components.txt.`;

  return { title, description };
}

export default function PageAgentsLlmsTxt() {
  return <PageAgentsLlmsTxtClient />;
}
