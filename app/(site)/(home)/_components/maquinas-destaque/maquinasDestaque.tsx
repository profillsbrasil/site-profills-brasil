import CardGridSket from './cardsGridMaquinas';

export default function MaquinasDestaque() {
  return (
    <div className='mx-auto flex w-full flex-col items-center justify-center gap-5 px-4 py-14 md:gap-7 md:py-20'>
      <div className='w-full max-w-6xl'>
        <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
          Máquinas em <span className='text-accent'>destaque</span>
        </h2>
        <p className='text-muted-foreground mt-2.5 text-sm md:text-base'>
          Conheça algumas das nossas linhas de máquinas em destaque
        </p>
      </div>
      <CardGridSket />
    </div>
  );
}
