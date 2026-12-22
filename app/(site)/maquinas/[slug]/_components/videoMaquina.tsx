import { AnimatedContainer } from '@/components/AnimatedContainer';
import type { MaquinaCatalogo } from '@/lib/data/maquinas';

interface VideoMaquinaProps {
  video?: MaquinaCatalogo['video'];
  nome: string;
}

export function VideoMaquina({ video, nome }: VideoMaquinaProps) {
  if (!video) return null;

  return (
    <section id='video' className='scroll-mt-28 py-10 md:py-14'>
      <AnimatedContainer>
        <h2 className='text-xl font-bold text-white md:text-2xl'>
          Veja a {nome} em operação
        </h2>
        <div className='relative mt-4 border border-dashed border-[rgba(148,178,235,0.35)] p-2'>
          <video
            controls
            width={video.width}
            height={video.height}
            preload='metadata'
            poster={video.poster}
            className='h-auto w-full'
            src={video.src}
          />
        </div>
      </AnimatedContainer>
    </section>
  );
}
