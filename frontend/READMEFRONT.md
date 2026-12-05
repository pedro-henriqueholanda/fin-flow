## Frontend (React + Vite + Tailwind CSS)

### Pré-requisitos
- Node.js 18+ instalado
- Backend rodando (veja instruções na seção do backend)

### Como rodar localmente

1. Clone o repositório e entre na pasta do frontend:
   ```bash
   git clone https://github.com/<seu-usuario>/gerenciador-de-tarefas-mern.git
   cd gerenciador-de-tarefas-mern/frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
   | Variável | Padrão | Função |
   | --- | --- | --- |
   | `VITE_API_URL` | `http://localhost:3000/api` | URL base da API |
   | `VITE_USE_MOCK` | `false` | `true` roda tudo em memória, sem backend (modo demonstração) |

   O Vite lê o `.env` só ao iniciar: reinicie `npm run dev` depois de editar. O backend precisa ter `FRONTEND_URL` igual à origem do frontend (ex.: `http://localhost:5173`), senão o CORS bloqueia as chamadas.

4. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço exibido no terminal (geralmente `http://localhost:5173`).

### Estrutura de pastas

```
frontend/
├── src/
│   ├── components/   # Sidebar, Header, StatCard, TransactionCard, TransactionFormModal,
│   │                 # ConfirmDialog, SkeletonList, AuthLayout, FormField, RotaProtegida
│   ├── pages/        # Login, Cadastro, Dashboard
│   ├── services/     # api.js (axios), authService, transactionService e mocks
│   ├── context/      # AuthContext (token e sessão)
│   ├── data/         # transacoesMock.js (dados do modo demonstração)
│   ├── utils/        # format.js (moeda, datas, validações, mensagens de erro)
│   ├── App.jsx
│   ├── index.css     # Tailwind + tokens (@theme)
│   └── main.jsx
├── Dockerfile, nginx.conf
├── .env.example
└── package.json
```

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run lint` | Verifica o código com oxlint |

### Docker

`docker compose up --build`, na raiz do repositório, sobe MongoDB, API e este frontend (nginx) em http://localhost:5173. Detalhes no README principal.

### Fluxo de autenticação
- Após login/cadastro bem-sucedido, o token JWT é salvo no `localStorage`.
- Todas as requisições às rotas de transações enviam automaticamente o header `Authorization: Bearer <token>` (configurado em `src/services/api.js`).
- Rotas protegidas (`/dashboard`) redirecionam para `/login` caso não haja token.
- Se a API responder `401` (token expirado ou inválido), a sessão é encerrada e o usuário volta ao login.
- Quem já está logado é redirecionado de `/login` e `/cadastro` para o painel.

### Endpoints usados da API

| Método | Rota | Uso |
| --- | --- | --- |
| POST | `/auth/register` | Cadastro (`name`, `email`, `password`) |
| POST | `/auth/login` | Login, devolve `{ token }` |
| GET | `/transactions` | Lista as transações do usuário |
| POST | `/transactions` | Cria (`type`, `value`, `category`, `description`, `date`) |
| PUT | `/transactions/:id` | Atualiza |
| DELETE | `/transactions/:id` | Exclui |

Detalhes do contrato tratados na camada de serviço: `value` chega como Decimal128 (`{ "$numberDecimal": "..." }`) e é convertido para número; a data é guardada à meia-noite UTC e formatada em UTC, para não aparecer um dia antes no fuso de Brasília.

## Plano de desenvolvimento (sprints)

O plano completo está em [`docs/PLANO-SPRINTS.md`](../docs/PLANO-SPRINTS.md).

### Sprint 1 — Integração funcional (25 a 27/11)
**Entregas:** serviços de API com axios e token JWT, CRUD de transações, resumo financeiro, filtros e busca, tratamento de erros e de sessão expirada, modo demonstração sem backend.
**Motivo:** o backend trabalha com transações; a interface precisava falar a mesma língua antes de qualquer refinamento visual.

### Sprint 2 — Telas e qualidade (28 a 30/11)
**Entregas:** visual de login e cadastro, validação por campo, estados de carregamento, modal de confirmação de exclusão e layout responsivo.
**Motivo:** trocar telas sem estilo e alertas do navegador por uma interface apresentável.

### Sprint 3 — Entrega e documentação (a partir de 01/12)
**Entregas:** README com instalação, variáveis e capturas, Docker Compose (MongoDB + API + frontend), roteiro de apresentação em [`docs/ROTEIRO-DEMO.md`](../docs/ROTEIRO-DEMO.md) e teste de clone limpo.
**Motivo:** qualquer pessoa precisa conseguir rodar o projeto do zero e a apresentação precisa ser reproduzível.

### Divisão da equipe
- **Pedro Henriqueholanda:** frontend (React, Vite, axios, componentes).
- **Guilherme:** backend (Express, MongoDB, JWT, bcrypt, CORS, validações).

## Planejamento Visual

### Passo 1 — Wireframe (Excalidraw)

Estrutura de componentes planejada antes da geração visual:

![Wireframe do Dashboard](docs/images/wireframe-gerenciador-transacoes.png)

**Componentes identificados:**
- **Header** — barra superior fixa com logo e menu do usuário
- **Sidebar** — menu lateral (Dashboard, Nova Transação, Categorias)
- **SaldoCard** — resumo do saldo atual
- **TransactionCard** — item individual da lista (componente reutilizável)
- **TransactionModal** — formulário de criar/editar (componente reutilizável)

### Passo 2 — Geração de UI com IA

A partir da estrutura definida no wireframe, foram criados 3 prompts (Galileo AI e v0) para gerar as peças visuais da interface. O texto completo dos prompts e das etapas de integração está em [`../docs/PROMPTS-IA.md`](../docs/PROMPTS-IA.md).

**1. Tela completa do Dashboard**

![Dashboard gerado](docs/images/dashboard.png)

**2. Componente TransactionCard**

![TransactionCard gerado](docs/images/transactioncard.png)

**3. Modal de criar/editar transação**

![Modal gerado](docs/images/modal.png)

Os resultados confirmam a estrutura de componentes planejada no wireframe: cards de transação reutilizáveis, modal isolado e layout consistente com header + sidebar.