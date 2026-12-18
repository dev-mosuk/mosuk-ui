import PageAgentsLlmsTxtClient from '@/app/overview/llms-txt/page.client';

export async function generateMetadata() {
  const title = `LLMs.txt`;
  const description = `Оглавление @mosuk/ui для LLM: /overview/llms.txt и /overview/llms-components.txt.`;

  return { title, description };
}

export default function PageAgentsLlmsTxt() {
  return <PageAgentsLlmsTxtClient />;
}
