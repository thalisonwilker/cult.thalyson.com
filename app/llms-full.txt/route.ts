import { getAllEssays } from '../../src/infrastructure/content-repository';
import { buildLlmsFullTxt } from '../../src/domain/llms';

export const dynamic = 'force-static';

export async function GET() {
  const essays = await getAllEssays();
  return new Response(buildLlmsFullTxt(essays), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
