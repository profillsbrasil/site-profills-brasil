'use client';

import { useEffect, useRef } from 'react';

import { ErroDoCampo, ariaDoErro } from '@/components/erroDoCampo';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ContactFormData } from '@/lib/schemas/contact-form';

import { type CampoDoCep } from '../hooks/useContactForm';
import * as m from 'motion/react-m';
import { Control, Controller, FieldErrors } from 'react-hook-form';

interface FormStep2Props {
  control: Control<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
  travados: CampoDoCep[];
}

const ESPERA_ANIMACAO_ENTRADA_MS = 300;

export function FormStep2({ control, errors, travados }: FormStep2Props) {
  const numberInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      numberInputRef.current?.focus();
    }, ESPERA_ANIMACAO_ENTRADA_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className='z-10 space-y-6'>
      <div className='space-y-2 text-center'>
        <h2 className='text-3xl font-bold'>Endereço</h2>
        <p className='text-muted-foreground'>
          Complete os dados do seu endereço
        </p>
      </div>

      <div className='z-10 w-full space-y-4'>
        <div className='z-10 space-y-2'>
          <Label htmlFor='street'>Rua/Logradouro</Label>
          <Controller
            name='street'
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id='street'
                placeholder='Rua das Flores'
                disabled={travados.includes('street')}
                className='!bg-muted disabled:text-muted-foreground disabled:opacity-80'
              />
            )}
          />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div className='space-y-2'>
            <Label htmlFor='number'>Número *</Label>
            <Controller
              name='number'
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  ref={numberInputRef}
                  id='number'
                  {...ariaDoErro('number', errors.number?.message)}
                  placeholder='100 ou S/N'
                  className='!bg-muted'
                />
              )}
            />
            <ErroDoCampo
              campo='number'
              mensagem={errors.number?.message}
              className='text-sm text-red-500'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='complement'>Complemento</Label>
            <Controller
              name='complement'
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id='complement'
                  placeholder='Digite o complemento'
                  className='!bg-muted'
                />
              )}
            />
          </div>
        </div>

        <div className='space-y-2'>
          <Label htmlFor='neighborhood'>Bairro</Label>
          <Controller
            name='neighborhood'
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id='neighborhood'
                placeholder='Centro'
                disabled={travados.includes('neighborhood')}
                className='!bg-muted disabled:text-muted-foreground disabled:opacity-80'
              />
            )}
          />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <div className='space-y-2'>
            <Label htmlFor='city'>Cidade *</Label>
            <Controller
              name='city'
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id='city'
                  {...ariaDoErro('city', errors.city?.message)}
                  placeholder='São Paulo'
                  disabled={travados.includes('city')}
                  className='!bg-muted disabled:text-muted-foreground disabled:opacity-80'
                />
              )}
            />
            <ErroDoCampo
              campo='city'
              mensagem={errors.city?.message}
              className='text-sm text-red-500'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='state'>Estado *</Label>
            <Controller
              name='state'
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id='state'
                  {...ariaDoErro('state', errors.state?.message)}
                  placeholder='SP'
                  disabled={travados.includes('state')}
                  className='!bg-muted disabled:text-muted-foreground disabled:opacity-80'
                />
              )}
            />
            <ErroDoCampo
              campo='state'
              mensagem={errors.state?.message}
              className='text-sm text-red-500'
            />
          </div>
        </div>
      </div>
    </m.div>
  );
}
