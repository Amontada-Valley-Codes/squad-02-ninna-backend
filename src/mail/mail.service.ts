import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false, // true se usar porta 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: { rejectUnauthorized: false },
    });
  }

  // método genérico
  private async sendMail(mailOptions: { to: string; subject: string; html: string }) {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL_FROM,
        ...mailOptions,
      });
      console.log(`Email enviado para ${mailOptions.to}`);
    } catch (error) {
      console.error('Erro ao enviar email:', error);
      throw new InternalServerErrorException('Não foi possível enviar o email');
    }
  }

  // Convite com botão
  async sendInviteEmail(to: string, link: string) {
    await this.sendMail({
      to,
      subject: 'Convite para se cadastrar na plataforma',
      html: `
        <p>Você recebeu um convite para se cadastrar na plataforma.</p>
        <p>Clique no botão abaixo para se registrar:</p>
        <a href="${link}" style="
          display: inline-block;
          padding: 12px 24px;
          margin: 10px 0;
          font-size: 16px;
          color: #fff;
          background-color: #28a745;
          text-decoration: none;
          border-radius: 5px;
        ">Registrar-se</a>
        <p>Se você não solicitou este convite, ignore este e-mail.</p>
      `,
    });
  }

  // Redefinição de senha com botão
  async sendResetPasswordEmail(to: string, link: string) {
    await this.sendMail({
      to,
      subject: 'Recuperação de senha',
      html: `
        <p>Você solicitou a redefinição de senha.</p>
        <p>Clique no botão abaixo para definir uma nova senha:</p>
        <a href="${link}" style="
          display: inline-block;
          padding: 12px 24px;
          margin: 10px 0;
          font-size: 16px;
          color: #fff;
          background-color: #007bff;
          text-decoration: none;
          border-radius: 5px;
        ">Redefinir Senha</a>
        <p>O link é válido por 1 hora. Se você não solicitou, ignore este e-mail.</p>
      `,
    });
  }
}
