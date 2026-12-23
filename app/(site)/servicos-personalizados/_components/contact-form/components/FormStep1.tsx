'use client';

import { ErroDoCampo, ariaDoErro } from '@/components/erroDoCampo';
import { Input, classeInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ContactFormData } from '@/lib/schemas/contact-form';
import { cn } from '@/lib/utils';

import * as m from 'motion/react-m';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

interface FormStep1Props {
  control: Control<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
  isLoadingCep: boolean;
  onCepComplete: (cep: string) => void;
}

export function FormStep1({
  control,
  errors,
  isLoadingCep,
  onCepComplete
}: FormStep1Props) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className='space-y-6'>
      <div className='space-y-2 text-center'>
        <h2 className='text-3xl font-bold'>Solicite seu Orçamento</h2>
        <p className='text-muted-foreground'>
          Vamos começar com seus dados básicos
        </p>
      </div>

      <div className='w-full space-y-4'>
        <div className='space-y-2'>
          <Label htmlFor='email'>E-mail *</Label>
          <Controller
            name='email'
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id='email'
                {...ariaDoErro('email', errors.email?.message)}
                type='email'
                placeholder='seu@email.com'
                className='!bg-muted'
              />
            )}
          />
          <ErroDoCampo
            campo='email'
            mensagem={errors.email?.message}
            className='text-sm text-red-500'
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='phone'>Telefone *</Label>
          <Controller
            name='phone'
            control={control}
            render={({ field }) => (
              <IMaskInput
                id='phone'
                {...ariaDoErro('phone', errors.phone?.message)}
                mask={['(00) 0000-0000', '(00) 00000-0000']}
                value={field.value}
                onAccept={(val) => field.onChange(String(val))}
                placeholder='(11) 99999-9999'
                type='tel'
                inputMode='numeric'
                className={cn(classeInput, 'bg-muted')}
              />
            )}
          />
          <ErroDoCampo
            campo='phone'
            mensagem={errors.phone?.message}
            className='text-sm text-red-500'
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='cep'>CEP *</Label>
          <div className='relative'>
            <Controller
              name='cep'
              control={control}
              render={({ field }) => (
                <IMaskInput
                  {...field}
                  id='cep'
                  {...ariaDoErro('cep', errors.cep?.message)}
                  mask='00000-000'
                  placeholder='12345-678'
                  onAccept={(value) => {
                    const v = String(value);
                    field.onChange(v);
                    onCepComplete(v);
                  }}
                  className={cn(classeInput, 'bg-muted')}
                />
              )}
            />
            {isLoadingCep && (
              <div className='absolute top-1/2 right-3 -translate-y-1/2'>
                <div className='h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent' />
              </div>
            )}
          </div>
          <ErroDoCampo
            campo='cep'
            mensagem={errors.cep?.message}
            className='text-sm text-red-500'
          />
        </div>
      </div>
    </m.div>
  );
}
