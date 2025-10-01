<p align="center">
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" />
  </a>
</p>

<h1 align="center">🚀 Plataforma de Inovação Aberta Corporativa - Backend</h1>

<p align="center">
  <a href="https://nodejs.org/" target="_blank">
    <img src="https://img.shields.io/badge/Node-%3E=20.0.0-brightgreen" alt="Node Version" />
  </a>
  <a href="https://www.npmjs.com/" target="_blank">
    <img src="https://img.shields.io/badge/NPM-%3E=10.0.0-blue" alt="NPM Version" />
  </a>
  <a href="https://www.docker.com/" target="_blank">
    <img src="https://img.shields.io/badge/Docker-Ready-0db7ed" alt="Docker Ready" />
  </a>
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square" alt="Built with NestJS" />
  </a>
</p>

<p align="center">
  <em>Backend desenvolvido com foco em escalabilidade, performance e boas práticas.</em>
</p>

---

## 📘 Sobre o Projeto
A **Plataforma de Inovação Aberta Corporativa** é uma **API desenvolvida com NestJS, Prisma ORM e Docker**, voltada para **gestão e colaboração de ideias, desafios e comentários** dentro de um ecossistema corporativo de inovação.

O backend foi projetado com foco em:
- 📈 **Escalabilidade**
- 🔒 **Segurança**
- ✅ **Boas práticas de desenvolvimento**

A aplicação utiliza **autenticação JWT**, **RBAC (Role-Based Access Control)** e segue padrões modernos de arquitetura.

---

## 🧭 Sumário
- [🧩 Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [🛠️ Passo a Passo de Instalação](#️-passo-a-passo-de-instalação)
- [⚡ Reset Automático com Docker](#-reset-automático-com-docker)
- [🧰 Estrutura do Projeto](#-estrutura-do-projeto)
- [👤 Autor](#-autor)
- [📄 Licença](#-licença)

---

## 🧩 Tecnologias Utilizadas

### 🚀 Backend & Core
- [NestJS](https://nestjs.com/) — Framework progressivo para Node.js
- [TypeScript](https://www.typescriptlang.org/) — Superset do JavaScript com tipagem estática
- [Prisma ORM](https://www.prisma.io/) — ORM moderno para bancos de dados
- [JWT](https://jwt.io/) — Autenticação baseada em tokens
- [RBAC](https://en.wikipedia.org/wiki/Role-based_access_control) — Controle de acesso baseado em papéis
- [Passport](http://www.passportjs.org/) + [passport-jwt](http://www.passportjs.org/packages/passport-jwt/) — Estratégia de autenticação

### 🐳 Infraestrutura & Build
- [Docker](https://www.docker.com/) — Containerização e orquestração
- [SWC](https://swc.rs/) — Transpilador rápido (substituto ao Babel/tsc)
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) — Linting e formatação automática

### 📬 Utilidades
- [Nodemailer](https://nodemailer.com/) — Envio de e-mails
- [Class-Validator](https://github.com/typestack/class-validator) — Validação de DTOs
- [Class-Transformer](https://github.com/typestack/class-transformer) — Transformação de objetos
- [Bcrypt](https://www.npmjs.com/package/bcrypt) — Criptografia de senhas

### 📊 Documentação
- [Swagger](https://swagger.io/) + [@nestjs/swagger](https://docs.nestjs.com/openapi/introduction) — Documentação interativa da API
- [Swagger UI Express](https://www.npmjs.com/package/swagger-ui-express)

### 🧪 Testes
- [Jest](https://jestjs.io/) — Testes unitários e integração
- [Supertest](https://www.npmjs.com/package/supertest) — Testes de endpoints
- [ts-jest](https://kulshekhar.github.io/ts-jest/) — Integração Jest + TypeScript

---

## 🛠️ Passo a Passo de Instalação

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/ValdianoRocha/plataforma-de-inovacao-aberta-corporativa-backend.git
```

### 2️⃣ Acessar a pasta do projeto
```bash
cd plataforma-de-inovacao-aberta-corporativa-backend
```

### 3️⃣ Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto baseado em `.env.example`.
```bash
cp .env.example .env
```

---

### 4️⃣ Reset Automático com Docker
O projeto já inclui um **script automatizado** que cria o `.env`, reseta as migrações do Prisma e sobe os containers automaticamente.

Basta executar:
```bash
npm run reset:docker
```

Esse comando irá:
- 🐳 Remover containers antigos e recriar o ambiente
- 🗄️ Rodar as migrações do Prisma
- 🚀 Iniciar o servidor da aplicação

Após a execução, o backend estará disponível em:
👉 [http://localhost:3001](http://localhost:3001)

---

## 🧰 Estrutura do Projeto

```
src/
 ┣ auth/          # Autenticação e segurança (JWT + RBAC)
 ┣ challenges/    # Gestão de desafios
 ┣ company/       # Gestão de empresas
 ┣ idea/          # Gestão de ideias
 ┣ idea-comment/  # Comentários em ideias
 ┣ idea-like/     # Likes em ideias
 ┣ mail/          # Envio de emails/notificações
 ┣ prisma/        # Configurações e migrações do Prisma
 ┣ startup/       # Gestão de startups
 ┣ app.controller.ts
 ┣ app.module.ts
 ┣ app.service.ts
 ┗ main.ts        # Ponto de entrada da aplicação
```

---

## 👨‍💻 Equipe

<table>
  <tr>
    <td align="center" style="vertical-align: middle;">
      <img src="https://avatars.githubusercontent.com/u/206109288?v=4" width="80" style="border-radius:50%;"/><br/>
      <strong>Valdiano Rocha</strong><br/>
      💼 Desenvolvedor Back-end<br/>
      <sub><em>NestJS • Prisma • Docker • TypeScript</em></sub><br/>
      <a href="https://github.com/ValdianoRocha">GitHub</a> | 
      <a href="https://www.linkedin.com/in/valdiano-rocha-4b82bb143/">LinkedIn</a>
    </td>
    <td align="center" style="vertical-align: middle;">
      <img src="https://avatars.githubusercontent.com/u/206598617?v=4" width="80" style="border-radius:50%;"/><br/>
      <strong>Marília Gabriele</strong><br/>
      💼 Desenvolvedora Back-end<br/>
      <sub><em>NestJS • Prisma • Docker • TypeScript</em></sub><br/>
      <a href="https://github.com/MarylyaGaby">GitHub</a> | 
      <a href="https://www.linkedin.com/in/mar%C3%ADlia-gabriele-81b9b6332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">LinkedIn</a>
    </td>
    <td align="center" style="vertical-align: middle;">
      <img src="https://avatars.githubusercontent.com/u/206740036?v=4" width="80" style="border-radius:50%;"/><br/>
      <strong>Joaquim Lima</strong><br/>
      💼 Desenvolvedor Back-end<br/>
      <sub><em>NestJS • Prisma • Docker • TypeScript</em></sub><br/>
      <a href="https://github.com/joaquimlima26">GitHub</a> | 
      <a href="https://www.linkedin.com/in/joaquim-lima-982166388/?trk=opento_sprofile_pfeditor">LinkedIn</a>
    </td>
    <td align="center" style="vertical-align: middle;">
      <img src="https://avatars.githubusercontent.com/u/206598766?v=4" width="80" style="border-radius:50%;"/><br/>
      <strong>Brendo</strong><br/>
      💼 Desenvolvedor Back-end<br/>
      <sub><em>NestJS • Prisma • Docker • TypeScript</em></sub><br/>
      <a href="https://github.com/brendo72">GitHub</a>
    </td>
  </tr>
</table>


---

## 📄 Licença
Este projeto é licenciado sob a **MIT License**.

