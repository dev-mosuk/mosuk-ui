import fs from 'node:fs';
import path from 'node:path';

import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/mcp/data/catalog';
import {
  resolveAgentFeatureDir,
  resolveFeatureDir,
} from '@/mcp/lib/paths';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import { truncateText } from '@/mcp/lib/truncate';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

function collectTsx(dir: string, base = dir): Array<{ rel: string; body: string }> {
  const out: Array<{ rel: string; body: string }> = [];
  if (!fs.existsSync(dir)) {
    return out;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === 'demo' ||
        entry.name === 'docs' ||
        entry.name === 'styles' ||
        entry.name === 'node_modules'
      ) {
        continue;
      }
      out.push(...collectTsx(full, base));
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.tsx')) {
      continue;
    }

    out.push({
      rel: path.relative(base, full).replace(/\\/g, '/'),
      body: fs.readFileSync(full, 'utf8'),
    });
  }

  return out.sort((a, b) => a.rel.localeCompare(b.rel));
}

export function registerGetComponentSource(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component_source',
    {
      title: 'Get component source',
      description:
        'Public .tsx sources for a mosuk-ui feature (from dist/agent snapshot or feature folder).',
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

      const agentDir = resolveAgentFeatureDir(kind, entry.slug);
      const featureDir = resolveFeatureDir(kind, entry.slug);
      const sourceDir = agentDir ?? featureDir;

      if (!sourceDir) {
        return mcpError({
          error: `No source snapshot for ${kind}/${entry.slug}.`,
          next: 'Rebuild mosuk-ui (copy agent sources into dist/agent).',
        });
      }

      const files = collectTsx(sourceDir);

      if (!files.length) {
        return mcpError({
          error: `No .tsx files under ${kind}/${entry.slug}.`,
        });
      }

      const parts = files.map(
        (file) => `## ${file.rel}\n\n\`\`\`tsx\n${file.body.trim()}\n\`\`\``,
      );
      const { text, truncated } = truncateText(parts.join('\n\n'));

      return mcpText(text, {
        ...entry,
        files: files.map((file) => file.rel),
        truncated,
        source: agentDir ? 'dist/agent' : 'feature',
      });
    },
  );
}
