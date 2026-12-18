import { registerGetComponent } from '@/mcp/tools/get-component';
import { registerGetComponentDocs } from '@/mcp/tools/get-component-docs';
import { registerGetComponentGuide } from '@/mcp/tools/get-component-guide';
import { registerGetComponentSource } from '@/mcp/tools/get-component-source';
import { registerGetComponentStyles } from '@/mcp/tools/get-component-styles';
import { registerGetDocs } from '@/mcp/tools/get-docs';
import { registerGetKitRules } from '@/mcp/tools/get-kit-rules';
import { registerGetOverview } from '@/mcp/tools/get-overview';
import { registerGetThemeVariables } from '@/mcp/tools/get-theme-variables';
import { registerListComponents } from '@/mcp/tools/list-components';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const INSTRUCTIONS = `You are assembling an interface from the mosuk-ui package.
Import only mosuk-ui/{components|blocks|providers|hooks|services|layout}/{feature}.
Use list_components / get_component / get_component_guide / get_component_docs /
get_component_source / get_component_styles / get_theme_variables.
stdio: npx -y --package mosuk-ui mosuk-ui-mcp
HTTP: https://ui.mosuk.ru/api/mcp (same tool catalog).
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
  registerGetComponentSource(server);
  registerGetComponentStyles(server);
  registerGetThemeVariables(server);
  registerGetDocs(server);
  registerGetKitRules(server);
  registerGetOverview(server);

  return server;
}
