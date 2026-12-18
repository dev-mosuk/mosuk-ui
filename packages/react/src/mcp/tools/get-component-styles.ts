import fs from 'node:fs';
import path from 'node:path';

import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/mcp/data/catalog';
import { resolveFeatureDir } from '@/mcp/lib/paths';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import { truncateText } from '@/mcp/lib/truncate';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

function readIfExists(file: string): string | null {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return null;
  }
  return fs.readFileSync(file, 'utf8');
}

export function registerGetComponentStyles(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component_styles',
    {
      title: 'Get component styles',
      description:
        'styles.module.css and utilities.css for a mosuk-ui feature (real CSS variables and data-*).',
      inputSchema: {
        kind: z.enum(catalogKinds),
        slug: z.string().describe('Hyphenated feature slug, e.g. button'),
      },
    },
    async ({ kind, slug }) => {
      const entry = findCatalogEntry(kind, slug);

      if (!entry) {
        return mcpError({
          error: `Slug "${slug}" not found in ${kind}.`,
          suggestions: suggestSlugs(kind, slug),
        });
      }

      const featureDir = resolveFeatureDir(kind, entry.slug);

      if (!featureDir) {
        return mcpError({
          error: `Feature folder missing for ${kind}/${entry.slug}.`,
        });
      }

      const stylesDir = path.join(featureDir, 'styles');
      const moduleCss = readIfExists(path.join(stylesDir, 'styles.module.css'));
      const utilitiesCss = readIfExists(path.join(stylesDir, 'utilities.css'));

      if (!moduleCss && !utilitiesCss) {
        return mcpError({
          error: `No styles under ${kind}/${entry.slug}/styles.`,
        });
      }

      const parts: string[] = [];
      if (moduleCss) {
        parts.push(`## styles.module.css\n\n\`\`\`css\n${moduleCss.trim()}\n\`\`\``);
      }
      if (utilitiesCss) {
        parts.push(`## utilities.css\n\n\`\`\`css\n${utilitiesCss.trim()}\n\`\`\``);
      }

      const { text, truncated } = truncateText(parts.join('\n\n'));

      return mcpText(text, {
        ...entry,
        hasModuleCss: Boolean(moduleCss),
        hasUtilitiesCss: Boolean(utilitiesCss),
        truncated,
      });
    },
  );
}
