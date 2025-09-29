import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `
    <!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" sizes="96x96" href="https://ninnahub.com.br/wp-content/themes/2021_ninna_hub_v2/assets/ico/favicon-96x96.png">
  <title>Ninna Hab - Documentação</title>
  <style>
    /* =====================
       ESTILO GERAL DA PÁGINA
    ====================== */
    body {
      margin: 0;
      padding: 0;
      height: 100vh;
      font-family: Arial, sans-serif;
      background: url('https://img.freepik.com/vetores-gratis/tecnologia-de-gradiente-de-fundo-futurista_23-2149122416.jpg?semt=ais_hybrid&w=740&q=80') no-repeat center center/cover;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    /* Camada escura semi-transparente sobre o fundo
       com efeito de gradiente para dar contraste */
    .overlay {
      background: radial-gradient(circle at center, rgba(0, 47, 108, 0.5), rgba(0, 0, 0, 0.9));
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
    }

    /* Container central do conteúdo */
    .content {
      position: relative;
      z-index: 1; /* fica acima do overlay */
      text-align: center;
      color: white;
      max-width: 1000px; /* limite no desktop */
      width: 90%; /* em telas menores não ultrapassa */
      padding: 20px;
      word-wrap: break-word; /* quebra linhas longas */
    }

    /* =====================
       LOGO COM EFEITO DE LUZ
    ====================== */
    .content img {
      width: 500px; /* tamanho padrão da logo no desktop */
      margin-bottom: 20px;
      border-radius: 20px; /* arredondar cantos da logo */
      position: relative;
      z-index: 2;
      /* Efeito de luz azul (glow) em volta da logo */
      box-shadow: 0 0 60px 20px rgba(0, 47, 108, 0.7);
    }

    /* Título principal */
    h1 {
      font-size: 2.5rem;
      margin-bottom: 10px;
    }

    /* Texto de descrição */
    p {
      font-size: 1.2rem;
      line-height: 1.6;
    }

    /* =====================
       BOTÃO DE ACESSO
    ====================== */
    /* Botão normal */
    .btn {
      margin-top: 20px;
      display: inline-block;
      padding: 12px 24px;
      background: #ff9800; /* cor laranja */
      color: white;
      font-size: 1rem;
      border-radius: 8px;
      text-decoration: none;
      transition: background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
      border: none;
      position: relative; /* necessário para glow mais "profundo" */
      z-index: 1;
    }

    /* Efeito no hover: cor mais escura + leve zoom + glow futurista */
    .btn:hover {
      background: #e68900;
      transform: scale(1.05);
      box-shadow: 
        0 0 10px rgba(0, 47, 108, 0.6),      /* brilho mais próximo */
        0 0 20px rgba(0, 47, 108, 0.5),      /* brilho intermediário */
        0 0 40px rgba(0, 47, 255, 0.4),      /* brilho maior e difuso */
        0 0 60px rgba(0, 47, 255, 0.3);      /* brilho distante e futurista */
    }

    /* Remove o contorno azul padrão do navegador */
    .btn:focus {
      outline: none;
    }

    /* =====================
       RESPONSIVIDADE
    ====================== */

    /* Tablets e celulares grandes (largura até 768px) */
    @media (max-width: 768px) {
      .content img {
        width: 250px; /* reduz logo */
        box-shadow: 0 0 30px 10px rgba(0, 47, 108, 0.7); /* ajusta glow */
      }

      h1 {
        font-size: 1.8rem; /* título menor */
      }

      p {
        font-size: 1rem; /* texto menor */
      }

      .btn {
        font-size: 0.9rem;
        padding: 10px 20px;
      }
      
    }

    /* Celulares pequenos (até 480px) */
    @media (max-width: 480px) {
      .content img {
        width: 180px; /* logo bem menor */
      }

      h1 {
        font-size: 1.5rem;
      }

      p {
        font-size: 0.9rem;
      }

      .btn {
        font-size: 0.8rem;
        padding: 8px 16px;
      }
    }
  </style>
</head>
<body>
  <!-- Camada de overlay para deixar o fundo mais bonito -->
  <div class="overlay"></div>

  <!-- Conteúdo principal -->
  <div class="content">
    <!-- Logo do Ninna Hab -->
    <img src="https://ninnahub.com.br/wp-content/uploads/2024/10/Background-7-e1753295872654.png" alt="Ninna Hab Logo">

    <!-- Título -->
    <h1>Documentação da Plataforma do NINNA</h1>

    <!-- Texto explicativo -->
    <p>
      Bem-vindo à documentação oficial da Plataforma multiempresa para gestão de desafios, ideias, startups e usuários.<br>
      Aqui você encontrará todas as informações necessárias para utilizar a <strong>API do Back-end</strong>.
    </p>

    <!-- Botão que leva para o Swagger -->
    <a href="/api/docs" target="_blank" class="btn">📖 Acessar Documentação</a>
  </div>
</body>
</html>
    `;
  }
}
