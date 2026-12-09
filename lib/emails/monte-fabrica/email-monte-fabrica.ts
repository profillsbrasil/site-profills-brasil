import {
  escaparHtml,
  renderTemplate
} from '@/lib/emails/_shared/template-engine';
import { createTransporter } from '@/lib/emails/_shared/transporter';
import type { Destinatario } from '@/lib/indicacao/destinatario';
import type { MonteFabricaFormData } from '@/lib/schemas/monte-fabrica-form';
import { SITE_URL } from '@/lib/seo/site';
import { logger } from '@/lib/utils/logger';

import { template as htmlEmailTemplate } from './email-template';

const createMonteFabricaEmailTemplate = (
  data: MonteFabricaFormData,
  indicadoPor = ''
) => {
  const currentDate = new Date().toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo'
  });

  const htmlTemplate = htmlEmailTemplate;

  const siteUrl = SITE_URL;

  const templateData = {
    subject: 'Solicitação de Projeto - Monte sua Fábrica',
    preheader: `Nova solicitação para montagem de fábrica de ${data.empresa}`,
    saudacao: 'Monte sua Fábrica',
    timestamp: `Solicitação recebida em: ${currentDate}`,
    indicadoPor,
    nome: data.nome,
    email: data.email,
    telefone: data.telefone,
    empresa: data.empresa,
    mensagem: data.mensagem,
    logoUrl: `${siteUrl}/logo-branco.png`,
    siteUrl: siteUrl
  };

  return renderTemplate(htmlTemplate, templateData);
};

export const sendMonteFabricaEmail = async (
  data: MonteFabricaFormData,
  destinatario: Destinatario
) => {
  const transporter = createTransporter();

  const indicadoPor = destinatario.vendedor
    ? `${destinatario.vendedor.nome} (${destinatario.vendedor.referral_code})`
    : '';

  const mailOptions = {
    from: {
      name: 'Site Profills',
      address: process.env.GMAIL_USER_SENDER!
    },
    to: destinatario.para,
    subject: `Monte sua Fábrica - ${data.empresa} - ${data.email}`,
    html: createMonteFabricaEmailTemplate(data, escaparHtml(indicadoPor)),
    text: `
Nova Solicitação - Monte sua Fábrica - Profills
${indicadoPor ? `\nIndicado por: ${indicadoPor}\n` : ''}
Data/Hora: ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}

DADOS DE CONTATO:
- Nome: ${data.nome}
- E-mail: ${data.email}
- Telefone: ${data.telefone}
- Empresa: ${data.empresa}

PROJETO:
Tipo: Montagem de Fábrica Completa

SERVIÇOS INCLUSOS:
- Consultoria técnica especializada
- Projeto personalizado para sua necessidade
- Fabricação de máquinas sob medida
- Instalação e treinamento completo
- Suporte técnico contínuo

DESCRIÇÃO DO PROJETO:
${data.mensagem}

---
Este e-mail foi gerado automaticamente pelo sistema Profills.
    `
  };

  try {
    const result = await transporter.sendMail(mailOptions);

    return { success: true, messageId: result.messageId };
  } catch (error) {
    logger.error('❌ Erro ao enviar e-mail Monte sua Fábrica:', error);
    throw new Error('Falha no envio do e-mail');
  }
};
