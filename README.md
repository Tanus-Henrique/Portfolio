# Portfólio · Tânus Henrique

Portfólio pessoal — apresentação profissional, projetos do GitHub em tempo real e formulário de contato. Tema escuro com identidade visual inspirada em sistema orbital/galáctico.

---

## Sobre

**Tânus Henrique Leal Corrêa**
Analista de Sistemas e Desenvolvedor focado em Automação RPA/IPA, Back-end Python e Análise de Dados.

📍 Recife, PE — Brasil
📧 [tanushenrique2@gmail.com](mailto:tanushenrique2@gmail.com)
💼 [LinkedIn](https://www.linkedin.com/in/tanus-henrique)
🐙 [GitHub](https://github.com/Tanus-Henrique)

---

## Stack do projeto

### Front-end
- **React 18** + **TypeScript 5**
- **Vite 5** (bundler / dev server)
- **Tailwind CSS 3** (estilização utility-first)
- **Framer Motion 11** (animações)
- **Lucide React** (ícones)

### Integrações
- **API GitHub** — projetos carregados em tempo real

---

## Estrutura do projeto

```
.
├── app/                          (código-fonte)
│   ├── core/                     (entrada da aplicação)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── shared/                   (recursos reutilizáveis)
│   │   ├── components/           (Navbar, Footer, CustomCursor, etc.)
│   │   ├── hooks/                (useTheme, useTypingEffect, useGithubProjects)
│   │   ├── models/               (interfaces: Project, Experience)
│   │   ├── services/             (githubService)
│   │   ├── styles/               (globals.css)
│   │   └── utils/                (animations, constants)
│   ├── features/                 (uma pasta por seção)
│   │   ├── hero/
│   │   ├── about/
│   │   ├── experience/
│   │   ├── projects/
│   │   └── contact/
│   └── vite-env.d.ts
├── config/                       (configurações)
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── index.html
├── package.json
└── tsconfig.json
```

---

## Como rodar

### Pré-requisitos
- Node.js 18+
- npm (ou pnpm/yarn)

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```
Abre em `http://localhost:5173`.

### Build de produção
```bash
npm run build
```
Gera os arquivos otimizados em `dist/`.

### Preview do build
```bash
npm run preview
```

---

## Seções do portfólio

| # | Seção | Conteúdo |
|---|---|---|
| 01 | **Início** | Apresentação, typing effect rotacionando cargos, composição visual orbital. |
| 02 | **Sobre** | Propósito + trajetória profissional + stack técnica + formação. |
| 03 | **Experiência** | Timeline vertical com cards das experiências profissionais. |
| 04 | **Projetos** | Grid 4×2 com repositórios públicos do GitHub (atualização automática). |
| 05 | **Contato** | Formulário (abre cliente de e-mail) + canais sociais. |

---

## Tecnologias do autor

> Stack utilizada no dia-a-dia profissional pelo Tânus

### Automação RPA / IPA
Python · Playwright · Selenium · Requests · PyAutoGUI · PyWinAuto · N8N

### Back-end
Python · Flask · FastAPI · Swagger · Postman · JWT · Flask-SQLAlchemy

### Análise de Dados
Pandas · NumPy · Matplotlib · SciPy · Statsmodels · PySpark · Power BI

### IA & Machine Learning
Anthropic API · Maritaca · TensorFlow · PyTorch · Churn Prediction

### Banco de Dados
PostgreSQL · MySQL · Neon · SQL

### Arquitetura & Práticas
MVC · Monolítica · REST API · Clean Code · Git · GitHub

---

## Formação

- **Pós-graduação em Engenharia de Dados** · Cesar School (2026 — 2027)
- **Análise e Desenvolvimento de Sistemas** · Faculdade Senac (2023 — 2025)
- **Domínio Digital 4.0 (CDD4.0)** · Softex / UECE (2024)

---

## Licença

Projeto pessoal. Código aberto para consulta e aprendizado.

© 2026 Tânus Henrique Leal Corrêa