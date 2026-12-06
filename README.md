# Wolf Motorcycle Club — Web App (Rust + React)

Aplicação web moderna para o **Wolf Motorcycle Club** (`wolfmotoclube.com.br`), construída com backend em **Rust (Axum)** e interface interativa em **React 18** com design dark moderno.

## Páginas Públicas (`sitemap.xml`)

Todas as rotas públicas originais do site foram preservadas com suporte a navegação SPA e acesso direto:

- `/` (`index.html` e `inicio.html`): Página inicial com apresentação do clube, história do **Covil** (Ipitanga), valores (**Irmandade, Lealdade, Disciplina, Família**) e próximo evento (**Open Covil**).
- `/inscricao` (`inscricao.html`): Formulário completo de inscrição com máscaras automáticas (CPF, telefone, data), validações no cliente e no servidor e geração de protocolo.
- `/contato` (`contato.html`): Formulário de contato, links para Instagram/Facebook e mapa interativo da sede.
- `/sitemap.xml`: Mapa XML das rotas públicas.

## Endpoints da API Rust

- `GET /api/health` — status do servidor
- `GET /api/club-info` — informações institucionais, endereço, valores e próximo evento
- `POST /api/inscricao` — valida e registra inscrições em `data/inscricoes.jsonl`
- `POST /api/contato` — valida e registra mensagens em `data/contatos.jsonl`

## Como Executar

```powershell
cargo run
```

Por padrão, o servidor inicia em `http://127.0.0.1:5003`. Para alterar host ou porta:

```powershell
$env:HOST = "0.0.0.0"
$env:PORT = "8080"
cargo run
```

## Testes

```powershell
cargo test
```

## Deploy no Portainer via Repositório Git

O projeto já inclui [Dockerfile](Dockerfile), [.dockerignore](.dockerignore) e [docker-compose.yml](docker-compose.yml) prontos para build multi-stage diretamente pelo Portainer:

1. No **Portainer**, acesse **Stacks → Add stack**.
2. Em **Build method**, selecione **Repository**.
3. Informe a URL do repositório Git privado no GitHub, ative **Authentication** e preencha seu usuário do GitHub + **Personal Access Token (PAT)** com permissão de leitura (`repo` ou `Contents: Read`).
4. Em **Reference**, informe `refs/heads/main`, e em **Compose path**, mantenha `docker-compose.yml`.
5. (Opcional) Em **Environment variables**, adicione `WOLFMC_PORT=8080` se quiser expor em outra porta externa (o padrão é `5003`).
6. Clique em **Deploy the stack**. Os envios de inscrição e contato são persistidos no volume Docker `wolfmc_data` (`/app/data`).
