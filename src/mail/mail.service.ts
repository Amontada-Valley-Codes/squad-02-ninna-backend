import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: Transporter;
  private readonly logger = new Logger(MailService.name);

  constructor() {
    const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env;

    if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS || !EMAIL_FROM) {
      throw new InternalServerErrorException('Variáveis de e-mail não configuradas corretamente');
    }

    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS, // senha de app gerada no Google
      },
      tls: {
        // ⚠️ Permite certificados autoassinados (apenas para ambiente local)
        rejectUnauthorized: false,
      },
    });
  }

  private async sendMail(mailOptions: { to: string; subject: string; html: string }) {
    try {
      await this.transporter.sendMail({
        from: `HiveHub <${process.env.EMAIL_USER}>`,
        ...mailOptions,
      });
      this.logger.log(`Email enviado para ${mailOptions.to}`);
    } catch (error) {
      this.logger.error(`Erro ao enviar email: ${error.message}`);
      throw new InternalServerErrorException('Não foi possível enviar o email');
    }
  }

  async sendInviteEmail(to: string, link: string) {
    await this.sendMail({
      to,
      subject: 'Convite para se cadastrar na plataforma',
      html: `
        <p>Você recebeu um convite para se cadastrar na plataforma.</p>
        <p>Clique no botão abaixo para se registrar:</p>
        <a href="${link}" style="
          display:inline-block;padding:12px 24px;margin:10px 0;
          font-size:16px;color:#fff;background-color:#28a745;
          text-decoration:none;border-radius:5px;
        ">Registrar-se</a>
        <p>Se você não solicitou este convite, ignore este e-mail.</p>
      `,
    });
  }

  async sendResetPasswordEmail(to: string, link: string) {
    await this.sendMail({
      to,
      subject: 'Recuperação de senha',
      html: `
        <p>Você solicitou a redefinição de senha.</p>
        <p>Clique no botão abaixo para definir uma nova senha:</p>
        <a href="${link}" style="
          display:inline-block;padding:12px 24px;margin:10px 0;
          font-size:16px;color:#fff;background-color:#007bff;
          text-decoration:none;border-radius:5px;
        ">Redefinir Senha</a>
        <p>O link é válido por 1 hora. Se você não solicitou, ignore este e-mail.</p>
      `,
    });
  }
}
