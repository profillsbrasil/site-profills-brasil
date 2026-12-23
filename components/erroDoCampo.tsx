import { cn } from '@/lib/utils';

interface ErroDoCampoProps {
  campo: string;
  mensagem: string | undefined;
  className?: string;
}

const idDoErro = (campo: string) => `${campo}-erro`;

export function ariaDoErro(campo: string, mensagem: string | undefined) {
  return mensagem
    ? ({
        'aria-invalid': true,
        'aria-describedby': idDoErro(campo)
      } as const)
    : {};
}

export function ErroDoCampo({ campo, mensagem, className }: ErroDoCampoProps) {
  if (!mensagem) return null;

  return (
    <p id={idDoErro(campo)} className={cn('text-xs', className)}>
      {mensagem}
    </p>
  );
}
