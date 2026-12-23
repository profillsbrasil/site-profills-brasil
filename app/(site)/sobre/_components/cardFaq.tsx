import Image from 'next/image';

import { BotaoEspecialista } from '@/components/indicacao/botaoEspecialista';
import { Highlighter } from '@/components/magicui/highlighter';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import { BlurFade } from '@/components/ui/blur-fade';
import { buttonVariants } from '@/components/ui/button';
import meninaSuporte from '@/lib/images/extras/suport-img.png';
import { cn } from '@/lib/utils';

import { ArrowRight } from 'lucide-react';

type FAQ = {
  pergunta: string;
  resposta: string;
  topicos?: string[];
};

export const faqQuestoes: FAQ[] = [
  {
    pergunta: 'Por que automatizar sua produção?',
    resposta:
      'Para ganhar escala com qualidade, reduzir perdas e liberar seu time para o que gera mais receita.',
    topicos: [
      'Envase higiênico e padronizado (boas práticas sanitárias).',
      'Mais produtividade e previsibilidade de volume.',
      'Dosagem precisa e menos desperdício.',
      'Rastreabilidade: lote, validade e conformidade.'
    ]
  },
  {
    pergunta: 'Como escolher o modelo de embalagem ideal?',
    resposta:
      'A Profills avalia produto, objetivo comercial e custos para indicar o melhor formato.',
    topicos: [
      'Perfil do produto: líquido, pastoso ou sólido.',
      'Vida útil, logística e apresentação.',
      'Opções: sachê 4 soldas, stand-up pouch, garrafas e formatos especiais.'
    ]
  },
  {
    pergunta: 'Quais os benefícios das máquinas Profills?',
    resposta:
      'Equipamentos projetados para eficiência, higiene e controle total da linha.',
    topicos: [
      'Automação e painel touchscreen (Indústria 4.0).',
      'Dosagem e comprimento configuráveis.',
      'Datador para lote/validade e conformidade.',
      'Componentes de alta qualidade.',
      'Suporte técnico e treinamento operacional.'
    ]
  },
  {
    pergunta: 'Por que a Profills?',
    resposta:
      'Especialistas em envase, com fábrica própria e produção sob medida.',
    topicos: [
      'Experiência em diferentes portes e segmentos.',
      '+1.200 clientes no Brasil e América do Sul.',
      'Instalação, garantia de 6 meses e reposição de peças.',
      'Projetos especiais e consultoria de layout fabril.',
      'Compromisso com prazos e qualidade.'
    ]
  },

  {
    pergunta: 'Vocês fazem instalação e treinamento?',
    resposta:
      'Sim. Entregamos a máquina pronta para operar e treinamos sua equipe.',
    topicos: [
      'Instalação no local e start-up da linha.',
      'Treinamento operacional e de manutenção.',
      'Manuais e boas práticas de uso.'
    ]
  },
  {
    pergunta: 'Qual é o prazo de entrega?',
    resposta:
      'Depende do modelo e da personalização. O prazo é informado na proposta.',
    topicos: [
      'Disponibilidade de componentes.',
      'Nível de customização do projeto.',
      'Cronograma acordado com o cliente.'
    ]
  },
  {
    pergunta: 'Há assistência técnica e peças de reposição?',
    resposta:
      'Sim. Oferecemos suporte remoto e presencial, além de reposição de peças.',
    topicos: [
      'Atendimento técnico dedicado.',
      'Manutenção preventiva (opcional).',
      'Envio ágil de peças.'
    ]
  },
  {
    pergunta: 'Atendem pequenos e grandes volumes?',
    resposta:
      'Sim. Nosso portfólio cobre linhas compactas até operações industriais.',
    topicos: [
      'Máquinas modulares e escaláveis.',
      'Adequação à capacidade desejada.',
      'Planos de expansão futura.'
    ]
  }
];

export default function CardFaq() {
  return (
    <div
      id='faq'
      className='flex h-full max-w-7xl flex-col gap-6 py-8 md:gap-8 md:py-10'>
      <div className='flex w-full justify-center'>
        <Highlighter
          action='underline'
          animationDuration={4000}
          textColor='text-2xl font-bold md:text-3xl'>
          Perguntas Frequentes
        </Highlighter>
      </div>
      <div className='flex w-full flex-col gap-6 md:flex-row md:gap-5'>
        <BlurFade delay={0.1} inView className='flex h-full w-full md:w-1/2'>
          <Accordion
            type='single'
            collapsible
            className='z-10 flex w-full flex-col gap-2'
            defaultValue='item-0'>
            {faqQuestoes.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className='bg-background border-border border transition-all duration-300 hover:shadow-md'>
                <AccordionTrigger className='hover:text-accent flex w-full border-b bg-muted px-4 py-3 text-left text-base font-semibold text-foreground transition-colors md:px-6 md:py-4 md:text-lg'>
                  {faq.pergunta}
                </AccordionTrigger>
                <AccordionContent
                  forceMount
                  className='bg-background flex w-full flex-col gap-4 px-4 pt-2 pb-4 md:px-6 md:pb-6'>
                  <p className='leading-relaxed text-muted-foreground'>
                    {faq.resposta}
                  </p>
                  {faq.topicos && faq.topicos.length > 0 && (
                    <div className='flex flex-col gap-2'>
                      <h4 className='text-sm font-medium text-foreground'>
                        Principais pontos:
                      </h4>
                      <ul className='space-y-1'>
                        {faq.topicos.map((topico, topicoIndex) => (
                          <li
                            key={topicoIndex}
                            className='flex items-start gap-2 text-sm text-muted-foreground'>
                            <span className='bg-accent mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full' />
                            {topico}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
        <BlurFade
          delay={0.2}
          inView
          className='relative flex h-full w-full flex-col items-center justify-center md:w-1/2'>
          <Image
            src={meninaSuporte}
            alt='Menina Suporte'
            sizes='(min-width: 1280px) 630px, 50vw'
            className='hidden h-3/4 w-full object-contain md:block md:h-full'
          />
          <div className='flex w-full flex-col items-center justify-center gap-2 p-3 md:p-4'>
            <h3 className='text-base font-semibold md:text-lg'>
              Não encontrou o que precisa?
            </h3>
            <BotaoEspecialista
              mensagem='Olá! Vim pelo site da Profills e tenho uma dúvida.'
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                '!bg-background hover:border-accent group hover:bg-accent/10 border-border rounded-xs px-6 py-3 font-semibold shadow-sm transition-all duration-300 hover:scale-[1.02] hover:text-black hover:shadow-md md:px-8 md:py-4'
              )}>
              <span className='text-sm md:text-base'>
                Fale com nossa equipe
              </span>
              <ArrowRight className='group-hover:text-accent ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 md:h-6 md:w-6' />
            </BotaoEspecialista>
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
