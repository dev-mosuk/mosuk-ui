import { readKitDocsFile } from '@/shared/mcp/lib/kit-fs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const body =
    readKitDocsFile('llms.txt') ??
    '# @mosuk/ui\n\nRun npm run build in @mosuk/ui to generate dist/docs/llms.txt.\n';

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
