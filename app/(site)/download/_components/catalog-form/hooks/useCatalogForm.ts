'use client';

import { useState } from 'react';

import { registrarLeadIndicacao } from '@/lib/analytics/indicacao';
import {
  type CatalogRequestData,
  catalogRequestSchema
} from '@/lib/schemas/catalog-request';
import { enviarFormulario } from '@/lib/utils/enviar-formulario';
import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

type Status = 'idle' | 'submitting' | 'success';

export function useCatalogForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [submittedEmail, setSubmittedEmail] = useState<string>('');

  const form = useForm<CatalogRequestData>({
    resolver: zodResolver(catalogRequestSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      document: '',
      phone: '',
      email: ''
    }
  });

  const onSubmit = async (values: CatalogRequestData) => {
    setStatus('submitting');

    try {
      const codigo = await enviarFormulario('/api/download-catalog', values);

      registrarLeadIndicacao('catalogo', codigo);

      setSubmittedEmail(values.email);
      setStatus('success');
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : 'Erro inesperado. Tente novamente em instantes.'
      );
      setStatus('idle');
    }
  };

  const restart = () => {
    form.reset();
    setSubmittedEmail('');
    setStatus('idle');
  };

  return { form, status, submittedEmail, onSubmit, restart };
}
