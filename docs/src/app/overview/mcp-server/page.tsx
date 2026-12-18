import PageMcpServerClient from '@/app/overview/mcp-server/page.client';

export async function generateMetadata() {
  const title = `MCP Server`;
  const description = `HTTP MCP mosuk-ui на mcp.mosuk.ru/mosuk-ui для агентов.`;

  return {
    title: title,
    description: description,
    openGraph: {
      siteName: `${process.env.NEXT_PUBLIC_SERVICE_NAME}`,
      type: `website`,
      locale: `ru_RU`,
      title: title,
      description: description,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SERVICE_URL}/static/logo/icon-512x512.png`,
          width: 512,
          height: 512,
        },
      ],
    },
  };
}

export default function PageMcpServer() {
  return <PageMcpServerClient />;
}
