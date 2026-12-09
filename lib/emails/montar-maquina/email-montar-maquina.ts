import {
  escaparHtml,
  renderTemplate
} from '@/lib/emails/_shared/template-engine';
import { createTransporter } from '@/lib/emails/_shared/transporter';
import type { Destinatario } from '@/lib/indicacao/destinatario';
import type { MontarMaquinaFormData } from '@/lib/schemas/montar-maquina-form';
import { SITE_URL } from '@/lib/seo/site';
import { logger } from '@/lib/utils/logger';

import { template as htmlEmailTemplate } from './email-template';

const createMontarMaquinaEmailTemplate = (
  data: MontarMaquinaFormData,
  indicadoPor = ''
) => {
  const currentDate = new Date().toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo'
  });

  const htmlTemplate = htmlEmailTemplate;
  const siteUrl = SITE_URL;

  const templateData = {
    subject: 'Solicitação de Orçamento - Monte sua Máquina',
    preheader: `Nova solicitação para montagem de máquina de ${data.nome}`,
    saudacao: 'Monte sua Máquina',
    timestamp: `Solicitação recebida em: ${currentDate}`,
    indicadoPor,
    nome: data.nome,
    email: data.email,
    telefone: data.contato,
    empresa: data.empresa,
    detalhes: data.detalhes,
    embalagem: data.selectedPackaging,
    produto: data.selectedProductType,
    logoUrl: `${siteUrl}/logo-branco.png`,
    siteUrl: siteUrl
  };

  return renderTemplate(htmlTemplate, templateData);
};

export const sendMontarMaquinaEmail = async (
  data: MontarMaquinaFormData,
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
    subject: `Monte sua Máquina - ${data.nome} - ${data.email}`,
    html: createMontarMaquinaEmailTemplate(data, escaparHtml(indicadoPor)),
    text: `
Nova Solicitação - Monte sua Máquina - Profills
${indicadoPor ? `\nIndicado por: ${indicadoPor}\n` : ''}
Data/Hora: ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}

DADOS DE CONTATO:
- Nome: ${data.nome}
- E-mail: ${data.email}
- Telefone: ${data.contato}
- Empresa: ${data.empresa}

PRODUTO/EMBALAGEM:
- Tipo de Produto: ${data.selectedProductType}
- Tipo de Embalagem: ${data.selectedPackaging}

DESCRIÇÃO DO PROJETO:
${data.detalhes}

---
Este e-mail foi gerado automaticamente pelo sistema Profills.
    `
  };

  try {
    const result = await transporter.sendMail(mailOptions);

    return { success: true, messageId: result.messageId };
  } catch (error) {
    logger.error('❌ Erro ao enviar e-mail Montar Máquina:', error);
    throw new Error('Falha no envio do e-mail');
  }
};
