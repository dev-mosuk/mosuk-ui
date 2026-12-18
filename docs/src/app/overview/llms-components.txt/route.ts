import { readKitDocsFile } from '@/shared/mcp/lib/kit-fs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const body =
    readKitDocsFile('llms-components.txt') ??
    '# @mosuk/ui components\n\nRun npm run build in @mosuk/ui to generate dist/docs.\n';

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
