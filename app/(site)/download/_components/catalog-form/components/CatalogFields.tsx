'use client';

import { ErroDoCampo, ariaDoErro } from '@/components/erroDoCampo';
import { Input, classeInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type CatalogRequestData } from '@/lib/schemas/catalog-request';
import { cn } from '@/lib/utils';

import * as m from 'motion/react-m';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

interface CatalogFieldsProps {
  control: Control<CatalogRequestData>;
  errors: FieldErrors<CatalogRequestData>;
}

const fieldClass =
  '!bg-white/5 !border-white/15 !text-slate-100 placeholder:!text-slate-400 focus-visible:!ring-2 focus-visible:!ring-blue-400/40';

export function CatalogFields({ control, errors }: CatalogFieldsProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
      className='w-full space-y-5'>
      <div className='space-y-2 text-center'>
        <h1 className='text-2xl font-bold text-white sm:text-3xl'>
          Catálogo Profills
        </h1>
        <p className='text-sm text-slate-300'>
          Preencha seus dados e receba o catálogo completo no seu email.
        </p>
      </div>

      <div className='space-y-4'>
        <div className='space-y-1.5'>
          <Label htmlFor='name' className='text-slate-200'>
            Nome ou Empresa *
          </Label>
          <Controller
            name='name'
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id='name'
                {...ariaDoErro('name', errors.name?.message)}
                placeholder='João Silva ou Indústria XYZ Ltda'
                className={cn(fieldClass, errors.name && '!border-red-400/70')}
              />
            )}
          />
          <ErroDoCampo
            campo='name'
            mensagem={errors.name?.message}
            className='text-red-300'
          />
        </div>

        <div className='space-y-1.5'>
          <Label htmlFor='document' className='text-slate-200'>
            CPF ou CNPJ *
          </Label>
          <Controller
            name='document'
            control={control}
            render={({ field }) => (
              <IMaskInput
                id='document'
                {...ariaDoErro('document', errors.document?.message)}
                mask={[
                  { mask: '000.000.000-00', maxLength: 11 },
                  { mask: '00.000.000/0000-00' }
                ]}
                value={field.value}
                onAccept={(val) => field.onChange(String(val))}
                placeholder='000.000.000-00 ou 00.000.000/0000-00'
                inputMode='numeric'
                className={cn(
                  classeInput,
                  fieldClass,
                  errors.document && '!border-red-400/70'
                )}
              />
            )}
          />
          <ErroDoCampo
            campo='document'
            mensagem={errors.document?.message}
            className='text-red-300'
          />
        </div>

        <div className='space-y-1.5'>
          <Label htmlFor='phone' className='text-slate-200'>
            Telefone *
          </Label>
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
                className={cn(
                  classeInput,
                  fieldClass,
                  errors.phone && '!border-red-400/70'
                )}
              />
            )}
          />
          <ErroDoCampo
            campo='phone'
            mensagem={errors.phone?.message}
            className='text-red-300'
          />
        </div>

        <div className='space-y-1.5'>
          <Label htmlFor='email' className='text-slate-200'>
            E-mail *
          </Label>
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
                className={cn(fieldClass, errors.email && '!border-red-400/70')}
              />
            )}
          />
          <ErroDoCampo
            campo='email'
            mensagem={errors.email?.message}
            className='text-red-300'
          />
        </div>
      </div>
    </m.div>
  );
}
