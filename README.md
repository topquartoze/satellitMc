# Satellit MC — Portal de servidores

Portal React + Vite para a rede Satellit MC, integrado ao Supabase e pronto para Cloudflare Pages.

## Desenvolvimento
```bash
npm install
npm run dev
```

## Publicação no Cloudflare Pages
- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

O projeto já usa a URL e a chave **publishable** do Supabase SatellitMC como valores padrão em `src/lib/supabase.js`. Se preferir configurar pelo painel Cloudflare, use:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

A chave publishable/anon é própria para frontend e depende das políticas RLS. Nunca coloque `service_role`, `sb_secret` ou senhas no repositório.

## Supabase
Projeto: `rimyhojntkenujneoxtm`.

Tabelas:
- `servers`: diretório público dos servidores.
- `site_admins`: administradores autorizados.
- `server_requests`: solicitações enviadas pelo público.
- `admin_login_attempts`: controle de tentativas de login.

A função Edge `admin-login` já existe no projeto e aplica o bloqueio de IP após cinco falhas por cinco dias. Ela precisa ter o secret `SUPABASE_SERVICE_ROLE_KEY` configurado no ambiente da função. A tabela `site_admins` ainda está sem administradores: crie primeiro o usuário em Supabase Auth e depois adicione o UUID desse usuário à tabela `public.site_admins`. Não habilite cadastro público de administradores.

O bucket público `server-media` foi criado para logos e banners. A escrita é restrita a usuários presentes em `site_admins`; leitura pública permite exibir os banners, inclusive GIFs.

## Rotas
- `/#/`: página inicial e diretório.
- `/#/server/ID`: página individual.
- `/#/request`: solicitação de adição.
- `/#/admin`: painel administrativo.

## Dados
Os tipos de parceria aceitos pelo banco são `associado`, `patrocinador` e `pego`. O painel mantém esses valores para respeitar a restrição existente no banco.
