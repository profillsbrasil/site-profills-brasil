'use client';

import { ErroDoCampo, ariaDoErro } from '@/components/erroDoCampo';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ContactFormData } from '@/lib/schemas/contact-form';

import * as m from 'motion/react-m';
import { Control, Controller, FieldErrors } from 'react-hook-form';

interface FormStep3Props {
  control: Control<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
}

const materials = [
  { value: 'aco-inox', label: 'Aço Inox' },
  { value: 'aco-carbono', label: 'Aço Carbono' }
];

const services = [
  { value: 'corte', label: 'Corte' },
  { value: 'corte-dobra', label: 'Corte + Dobra' },
  { value: 'corte-dobra-solda', label: 'Corte + Dobra + Solda' }
];

const finishes = [
  { value: 'escovado', label: 'Escovado' },
  { value: 'polido', label: 'Polido' },
  { value: 'sem-acabamento', label: 'Sem Acabamento' }
];

export function FormStep3({ control, errors }: FormStep3Props) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className='space-y-6'>
      <div className='space-y-2 text-center'>
        <h2 className='text-3xl font-bold'>Nos diga sua Ideia</h2>
        <p className='text-muted-foreground'>
          Conte-nos sobre o projeto que você tem em mente
        </p>
      </div>

      <div className='space-y-4'>
        <div className='space-y-2'>
          <Label htmlFor='material'>Material *</Label>
          <Controller
            name='material'
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger
                  id='material'
                  {...ariaDoErro('material', errors.material?.message)}
                  className='!bg-muted w-full'>
                  <SelectValue placeholder='Selecione o material' />
                </SelectTrigger>
                <SelectContent>
                  {materials.map((material) => (
                    <SelectItem key={material.value} value={material.value}>
                      {material.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <ErroDoCampo
            campo='material'
            mensagem={errors.material?.message}
            className='text-sm text-red-500'
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='service'>Serviços *</Label>
          <Controller
            name='service'
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger
                  id='service'
                  {...ariaDoErro('service', errors.service?.message)}
                  className='!bg-muted w-full'>
                  <SelectValue placeholder='Selecione o serviço' />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      {service.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <ErroDoCampo
            campo='service'
            mensagem={errors.service?.message}
            className='text-sm text-red-500'
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='finish'>Acabamento *</Label>
          <Controller
            name='finish'
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger
                  id='finish'
                  {...ariaDoErro('finish', errors.finish?.message)}
                  className='!bg-muted w-full'>
                  <SelectValue placeholder='Selecione o acabamento' />
                </SelectTrigger>
                <SelectContent>
                  {finishes.map((finish) => (
                    <SelectItem key={finish.value} value={finish.value}>
                      {finish.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <ErroDoCampo
            campo='finish'
            mensagem={errors.finish?.message}
            className='text-sm text-red-500'
          />
        </div>

        <div className='w-full space-y-2'>
          <Label htmlFor='details'>Detalhes Adicionais</Label>
          <Controller
            name='details'
            control={control}
            render={({ field }) => (
              <Textarea
                {...field}
                id='details'
                placeholder='Descreva detalhes específicos do seu projeto, medidas, quantidades, prazo desejado, etc.'
                className='!bg-muted min-h-24'
              />
            )}
          />
        </div>
      </div>
    </m.div>
  );
}
