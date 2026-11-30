import { montarLlmsTxt } from '@/lib/seo/llms';

export const dynamic = 'force-static';

export function GET() {
  return new Response(montarLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
