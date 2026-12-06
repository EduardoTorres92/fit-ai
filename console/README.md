# FIT.AI Console (M0)

Área web de **coach** e **admin** em Vite + JavaScript puro, servida em `/console/` no mesmo domínio do app aluno.

## Desenvolvimento

```bash
cd console
npm install
npm run dev
```

O Vite sobe na porta **5174** e faz proxy de `/api` para `http://127.0.0.1:3000` (rode `npm start` na raiz do repositório em outro terminal).

## Produção / Hostinger

```bash
cd console && npm ci && npm run build
```

O `server.mjs` serve os arquivos de `console/dist` em `/console/`. A Hostinger não roda esse build no deploy, por isso o `console/dist` fica no git: **depois de mudar o console, rode o build e faça commit do `dist`**.

## Login

Mesmo Supabase do app público (`SB_URL` / chave publicável em `src/config.js`). Papéis vêm de `app_papeis`; coach exige aprovação em `coach_solicitacoes`.

## Primeiro admin

Após aplicar a migration `20261201_admin_papeis.sql`, insira o papel `admin` para o e-mail configurado em `ALLOWED_EMAIL` (ver comentário no topo da migration).