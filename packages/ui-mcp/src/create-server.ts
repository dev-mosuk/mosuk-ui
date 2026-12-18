import { registerGetComponent } from '@/tools/get-component';
import { registerGetComponentDocs } from '@/tools/get-component-docs';
import { registerGetComponentGuide } from '@/tools/get-component-guide';
import { registerGetComponentSource } from '@/tools/get-component-source';
import { registerGetComponentStyles } from '@/tools/get-component-styles';
import { registerGetDocs } from '@/tools/get-docs';
import { registerGetKitRules } from '@/tools/get-kit-rules';
import { registerGetOverview } from '@/tools/get-overview';
import { registerGetThemeVariables } from '@/tools/get-theme-variables';
import { registerListComponents } from '@/tools/list-components';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const INSTRUCTIONS = `You are assembling an interface from the @mosuk/ui package.
Import only @mosuk/ui/{components|blocks|providers|hooks|services|layout}/{feature}.
Use list_components / get_component / get_component_guide / get_component_docs /
get_component_source / get_component_styles / get_theme_variables.
stdio: npx -y @mosuk/ui-mcp@latest
HTTP: https://ui.mosuk.ru/api/mcp (same tool catalog).
Page structure is the next-js MCP, not this server.`;

export function createMosukUiMcpServer(): McpServer {
  const server = new McpServer(
    { name: '@mosuk/ui', version: '1.0.34' },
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
