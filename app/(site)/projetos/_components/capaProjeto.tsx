import Image, { type StaticImageData } from 'next/image';

import { EntradaTopo } from '@/components/entradaTopo';

/** Imagem de abertura das páginas de projeto. O `w-full` guarda o espaço antes de a imagem chegar. */
export function CapaProjeto({
  imagem,
  alt
}: {
  imagem: StaticImageData;
  alt: string;
}) {
  return (
    <EntradaTopo className='w-full'>
      <div className='flex h-full w-full flex-col items-center justify-center pt-5 md:pt-0'>
        <Image
          src={imagem}
          preload
          sizes='(min-width: 1152px) 1152px, 100vw'
          alt={alt}
          className='z-10 h-full w-full rounded-xs object-contain shadow-xl'
          style={{ maxWidth: imagem.width }}
        />
      </div>
    </EntradaTopo>
  );
}
