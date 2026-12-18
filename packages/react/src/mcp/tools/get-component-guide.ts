import fs from 'node:fs';
import path from 'node:path';

import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/mcp/data/catalog';
import { resolveGuidesDir } from '@/mcp/lib/paths';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetComponentGuide(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component_guide',
    {
      title: 'Get component agent guide',
      description:
        'Prose workflow for a mosuk-ui feature: назначение, анатомия, как собрать, anti-patterns.',
      inputSchema: {
        kind: z.enum(catalogKinds),
        slug: z.string().describe('Hyphenated feature slug, e.g. button'),
      },
    },
    async ({ kind, slug }) => {
      const normalized = slug.toLowerCase();
      const entry = findCatalogEntry(kind, normalized);
      const guideFile = path.join(resolveGuidesDir(), kind, `${normalized}.md`);
      const hasGuide = fs.existsSync(guideFile);

      if (!entry && !hasGuide) {
        return mcpError({
          error: `Slug "${slug}" not found in ${kind}.`,
          suggestions: suggestSlugs(kind, normalized),
          next: 'Retry get_component_guide or list_components.',
        });
      }

      if (!hasGuide) {
        return mcpError({
          error: `Agent guide missing for ${kind}/${normalized}.`,
          next: 'Use get_component_docs when docs are available.',
        });
      }

      const markdown = fs.readFileSync(guideFile, 'utf8');

      return mcpText(markdown, {
        kind,
        slug: normalized,
        importPath: entry?.importPath ?? `mosuk-ui/${kind}/${normalized}`,
        next: 'get_component_docs for full Props and Example tables.',
      });
    },
  );
}
