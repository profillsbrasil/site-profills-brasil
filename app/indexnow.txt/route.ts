import { chaveIndexNow } from '@/lib/seo/indexnow';

export const dynamic = 'force-dynamic';

export function GET() {
  const chave = chaveIndexNow();

  if (!chave) return new Response('Not found', { status: 404 });

  return new Response(chave, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
