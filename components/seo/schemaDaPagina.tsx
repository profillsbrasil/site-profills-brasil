import { breadcrumbSchema, paginaSchema } from '@/lib/seo/schemas';

import { JsonLd } from './jsonLd';

/**
 * JSON-LD de uma página institucional: o WebPage e a trilha Início › página.
 * Recebe o mesmo objeto que alimenta `metadataDaPagina`.
 */
export function SchemaDaPagina({
  titulo,
  descricao,
  path,
  tipo
}: {
  titulo: string;
  descricao: string;
  path: string;
  tipo?: 'WebPage' | 'CollectionPage' | 'Blog';
}) {
  return (
    <>
      <JsonLd data={paginaSchema({ titulo, descricao, path, tipo })} />
      <JsonLd
        data={breadcrumbSchema([
          { nome: 'Início', path: '/' },
          { nome: titulo, path }
        ])}
      />
    </>
  );
}
