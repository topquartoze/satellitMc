# Satellit MC

Site da rede Satellit MC.

## Tecnologias
- React 19
- Vite 6
- JavaScript (JSX)
- CSS
- Supabase (Auth, Database e Storage)
- Lucide React

## Executar localmente
Requisitos: Node.js 20 ou superior e npm.

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura
```
.
├── index.html
├── src/
│   ├── main.jsx
│   └── style.css
├── public/
│   ├── _headers
│   ├── robots.txt
│   ├── favicon.svg
│   └── images/
│       └── satellit-logo.svg
├── package.json
└── vite.config.js
```

## Supabase
O frontend usa uma chave publishable, própria para uso público no navegador. A segurança dos dados depende das políticas RLS, permissões do Storage e validações das Edge Functions. Nunca coloque uma chave `service_role`, senha ou segredo privado no frontend.

A autenticação administrativa usa a Edge Function `admin-login`; os arquivos enviados usam o bucket `server-media`.

## Deploy no Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Framework preset: Vite (ou None, com os comandos acima)

## Manutenção
- `src/main.jsx`: comportamento, componentes, telas e integração com Supabase.
- `src/style.css`: aparência e responsividade.
- `public/images/`: imagens estáticas do site, acessíveis por caminhos como `/images/satellit-logo.svg`.
- `index.html`: documento HTML de entrada.

Não altere nomes de tabelas, bucket ou Edge Function sem atualizar também o projeto Supabase.
