import { getAllEssays } from '../../src/infrastructure/content-repository';
import { buildLlmsTxt } from '../../src/domain/llms';

export const dynamic = 'force-static';

export async function GET() {
  const essays = await getAllEssays();
  return new Response(buildLlmsTxt(essays), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
