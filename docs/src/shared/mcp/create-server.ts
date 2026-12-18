import { registerGetComponent } from '@/shared/mcp/tools/get-component';
import { registerGetComponentDocs } from '@/shared/mcp/tools/get-component-docs';
import { registerGetComponentGuide } from '@/shared/mcp/tools/get-component-guide';
import { registerGetDocs } from '@/shared/mcp/tools/get-docs';
import { registerGetKitRules } from '@/shared/mcp/tools/get-kit-rules';
import { registerGetOverview } from '@/shared/mcp/tools/get-overview';
import { registerListComponents } from '@/shared/mcp/tools/list-components';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const INSTRUCTIONS = `You are assembling an interface from the mosuk-ui package.
Import only mosuk-ui/{components|blocks|providers|hooks|services}/{feature}.
Use list_components / get_component / get_component_guide / get_component_docs.
Kit MCP endpoint: https://ui.mosuk.ru/api/mcp (local: docs app /api/mcp).
Page structure is the next-js MCP, not this server.`;

export function createMosukUiMcpServer(): McpServer {
  const server = new McpServer(
    { name: 'mosuk-ui', version: '1.0.0' },
    { instructions: INSTRUCTIONS },
  );

  registerListComponents(server);
  registerGetComponent(server);
  registerGetComponentDocs(server);
  registerGetComponentGuide(server);
  registerGetDocs(server);
  registerGetKitRules(server);
  registerGetOverview(server);

  return server;
}
