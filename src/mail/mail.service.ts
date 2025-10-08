

import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class mailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // true se usar porta 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // precisa ser "App Password"
      },
      tls: {
        rejectUnauthorized: false, // necessário se o Node reclamar de certificado
      },
    });
  }

  async sendInviteEmail(to: string, link: string) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject: 'Convite para se cadastrar na plataforma',
      html: `<p>Você recebeu um convite para se cadastrar.</p>
             <p>Clique no link para se registrar: <a href="${link}">${link}</a></p>`,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Email enviado para ${to}`);
    } catch (error) {
      console.error('Erro ao enviar email:', error);
      throw new InternalServerErrorException('Não foi possível enviar o email');
    }
  }
}