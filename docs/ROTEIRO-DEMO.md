# Roteiro da apresentação (AP2)

Duração sugerida: **7 a 8 minutos** (5 de demonstração + 2 a 3 de perguntas). Cada integrante fala da sua parte.

## Antes de começar (10 minutos antes)

- [ ] `docker compose up --build` já rodou e http://localhost:5173 abre (ou backend + `npm run dev` em dois terminais).
- [ ] Backend responde em http://localhost:3000 (`{"message":"API funcionando!"}`).
- [ ] Conta de teste criada (ex.: `demo@email.com` / `demo123`) e 3 a 4 transações lançadas, entre entradas e saídas.
- [ ] Navegador em tela cheia, zoom 100%, sem abas pessoais abertas.
- [ ] **Plano B pronto:** `frontend/.env` com `VITE_USE_MOCK=true` num segundo terminal (porta 5174: `npm run dev -- --port 5174`). Se a API ou a internet falhar, a demonstração continua sem backend.

## Sequência da demonstração

| Tempo | Quem | O que mostrar | O que dizer |
| --- | --- | --- | --- |
| 0:00 | Pedro | Tela de login | O projeto é um gerenciador financeiro MERN: usuários, login com JWT e transações de entrada e saída. |
| 0:30 | Pedro | Cadastro: enviar vazio, depois senha curta | Validação por campo no cliente, antes de chamar a API. |
| 1:15 | Pedro | Cadastrar e entrar | Após o cadastro o login mostra o aviso de sucesso; o token JWT fica no `localStorage`. |
| 1:45 | Pedro | Painel: saldo, entradas, saídas | Os totais são calculados a partir da lista vinda da API. |
| 2:30 | Pedro | Nova transação, editar, filtrar e buscar | Modal reutilizável para criar e editar; filtros e busca no cliente. |
| 3:30 | Pedro | Excluir (modal de confirmação, Esc cancela) | Componente próprio no lugar do `window.confirm`. |
| 4:00 | Pedro | Reduzir a janela (celular) | Layout responsivo. |
| 4:30 | Guilherme | Postman ou terminal: `POST /api/auth/login`, `GET /api/transactions` sem token (401) e com token | JWT, bcrypt, middleware de autenticação e validações no backend. |
| 5:30 | Guilherme | Estrutura de pastas do backend e `docker-compose.yml` | Separação em rotas, controllers, models e middlewares; empacotamento com Docker. |
| 6:30 | Ambos | Encerramento | Fluxo completo Frontend → API → MongoDB com autenticação. |

## Mapeamento com os requisitos da disciplina

| Requisito | Onde está |
| --- | --- |
| Pelo menos 3 telas | Login, Cadastro e Dashboard |
| Hooks do React | `useState`, `useEffect`, `useMemo`, `useContext` (Dashboard, AuthContext) |
| Axios | `frontend/src/services/api.js` e serviços |
| Autenticação por token | `AuthContext`, interceptor do axios, `RotaProtegida` |
| Componentes reutilizáveis | `TransactionCard`, `TransactionFormModal`, `ConfirmDialog`, `FormField`, `StatCard` |
| JWT, bcrypt, CORS, validação | Backend (`authController`, middlewares, `cors({ origin })`) |
| README | `README.md` (raiz) e `frontend/READMEFRONT.md` |
| Commits dos dois integrantes | Histórico do GitHub |
| Docker (opcional, +5%) | `docker-compose.yml`, `backend/Dockerfile`, `frontend/Dockerfile` |

## Perguntas prováveis

- **Onde o token fica e por quê?** No `localStorage`, enviado pelo interceptor do axios em todo pedido. Simples para o projeto; em produção, cookie `httpOnly` reduz o risco de XSS.
- **O que acontece se o token expirar?** A API responde 401, o interceptor dispara um evento e o `AuthContext` encerra a sessão: o usuário volta ao login.
- **Por que o valor chega como `$numberDecimal`?** O campo é `Decimal128` no Mongoose; a camada de serviço converte para número.
- **Por que a data aparece correta no Brasil?** A data é salva à meia-noite UTC e formatada em UTC; formatar no fuso local mostraria o dia anterior.
- **Como rodar sem backend?** `VITE_USE_MOCK=true` usa dados em memória.
- **O que ficou de fora?** Gráficos por categoria, filtro por período e testes automatizados no repositório.

## Se algo der errado

- **Tela branca ou erro de rede:** conferir se a API está no ar e se `FRONTEND_URL` é exatamente a origem do navegador (`http://localhost:5173`).
- **CORS bloqueando:** reiniciar o backend após editar o `.env`; reiniciar o `npm run dev` após editar o `.env` do frontend.
- **Banco indisponível:** trocar para o plano B (modo demonstração) e avisar que a persistência será mostrada pelo Postman.
