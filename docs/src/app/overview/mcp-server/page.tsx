import PageAgentsMcpServerClient from '@/app/overview/mcp-server/page.client';

export async function generateMetadata() {
  const title = `MCP Server`;
  const description = `Streamable HTTP MCP @mosuk/ui на ui.mosuk.ru/api/mcp для агентов.`;

  return {
    title,
    description,
    openGraph: {
      siteName: `${process.env.NEXT_PUBLIC_SERVICE_NAME}`,
      type: `website`,
      locale: `ru_RU`,
      title,
      description,
    },
  };
}

export default function PageAgentsMcpServer() {
  return <PageAgentsMcpServerClient />;
}
