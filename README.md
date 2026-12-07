# 💰 Gerenciador Financeiro MERN

**Disciplina:** Linguagens e Tecnologias para Desenvolvimento WEB

**Integrantes:**
- Pedro Henrique Holanda de Oliveira Bezerra — Responsável pelo frontend
- Antonio Guilherme Viana Silva — Responsável pelo backend

Projeto acadêmico desenvolvido para a disciplina **Desenvolvimento Web (Stack MERN)**. Trata-se de uma aplicação web para gerenciamento de finanças pessoais, com cadastro e login de usuários, autenticação via **JWT**, CRUD completo de transações financeiras (entradas e saídas) e persistência de dados em **MongoDB**.

A solução integra **React** (frontend), **Node.js** e **Express** (API REST), **MongoDB** (banco de dados) e **Docker Compose** para orquestração dos serviços.

> **Status do projeto:** concluído, integrado e validado com testes funcionais a partir de clonagem limpa via Docker Compose.

### 🚀 Execução rápida com Docker

> **Pré-requisito:** ter o **Docker Desktop** instalado e em execução.

Na raiz do repositório, execute:

```bash
docker compose up --build
```

O comando inicia automaticamente os três serviços da aplicação: **frontend**, **backend** e **MongoDB** (local, em container).

Após a inicialização, acesse no computador onde o projeto está executando:

* **Aplicação (frontend): http://localhost:5173**
* **API (backend): http://localhost:3000**

*(Esses endereços são locais e acessíveis apenas na máquina em execução.)*

Para mais detalhes sobre portas, variáveis de ambiente, uso com MongoDB Atlas ou execução manual sem Docker, consulte [Executando com Docker](#-executando-com-docker) e [Configuração do ambiente](#-configuração-do-ambiente).

---

## 📌 Sobre o projeto

O Gerenciador Financeiro MERN foi pensado para resolver uma necessidade prática: registrar e consultar movimentações financeiras sem transformar o controle financeiro em uma aplicação excessivamente complexa.

A proposta inicial é trabalhar com duas entidades principais:

* **Usuário**: responsável pela autenticação e propriedade dos dados.
* **Transação**: representa uma entrada ou saída financeira pertencente a um usuário.

O sistema utiliza autenticação baseada em **JWT**, armazenamento seguro de senhas com **bcrypt** e persistência em **MongoDB** (local via Docker por padrão, com suporte a **MongoDB Atlas** como alternativa).

---

## 🎯 Objetivos

* Criar e autenticar usuários.
* Armazenar senhas utilizando hash com bcrypt.
* Emitir e validar tokens JWT.
* Registrar entradas e saídas financeiras.
* Listar as transações do usuário autenticado.
* Editar transações existentes.
* Excluir transações.
* Integrar uma interface React a uma API REST desenvolvida em Node.js e Express.
* Aplicar organização por responsabilidades, separando rotas, controllers, models e middlewares.

---

## 🧩 Tecnologias utilizadas

| Tecnologia        | Finalidade                              |
| ----------------- | --------------------------------------- |
| **React**         | Interface do usuário                    |
| **Tailwind CSS**  | Estilização por classes utilitárias     |
| **Vite**          | Ambiente de desenvolvimento do frontend |
| **Axios**         | Comunicação entre frontend e API        |
| **Node.js**       | Ambiente de execução do backend         |
| **Express**       | Servidor HTTP e API REST                |
| **MongoDB / MongoDB Atlas** | Banco de dados NoSQL (local via Docker ou em nuvem via Atlas) |
| **Mongoose**      | Modelagem e acesso ao MongoDB           |
| **bcrypt**        | Hash de senhas                          |
| **jsonwebtoken**  | Autenticação com JWT                    |
| **cors**          | Controle de comunicação entre origens   |
| **dotenv**        | Variáveis de ambiente                   |
| **Git / GitHub**  | Controle de versão e colaboração        |
| **Postman**       | Testes da API                           |

> **Docker** e **Docker Compose** empacotam MongoDB, API e frontend (veja [Executando com Docker](#-executando-com-docker)).

---

## 🏗️ Arquitetura

A aplicação segue uma arquitetura em camadas, separando apresentação, API, regras de negócio e persistência.

```mermaid
flowchart LR
    A[React / Vite] -->|HTTP + JSON| B[Express API]
    B --> C[Routes]
    C --> D[Middlewares]
    D --> E[Controllers]
    E --> F[Mongoose]
    F --> G[(MongoDB Atlas)]
```

### Fluxo de autenticação

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant A as API
    participant DB as MongoDB

    U->>F: Informa e-mail e senha
    F->>A: POST /api/auth/login
    A->>DB: Busca usuário
    A->>A: bcrypt.compare()
    A->>A: jwt.sign()
    A-->>F: Retorna JWT
    F->>F: Armazena token
```

### Fluxo de uma transação protegida

```mermaid
flowchart TD
    A[Frontend] --> B[Axios]
    B --> C[Authorization: Bearer TOKEN]
    C --> D[Express Route]
    D --> E[authMiddleware]
    E --> F[Controller]
    F --> G[Mongoose]
    G --> H[(MongoDB)]
    H --> F
    F --> B
    B --> A
```

---

## 📂 Estrutura do projeto

```text
gerenciador-de-tarefas-mern/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── transactionController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Transaction.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── transactionRoutes.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── package-lock.json
│
├── LICENSE
└── README.md
```

---

## 🗃️ Modelo de dados

### Usuário

```text
User
├── _id
├── name
├── email
└── password
```

A senha é armazenada como hash utilizando bcrypt e não em texto puro.

### Transação

```text
Transaction
├── _id
├── user      → referência ao User
├── type      → entrada | saida
├── value
├── category
├── description
└── date
```

### Relacionamento

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : possui
    USER {
        ObjectId _id
        string name
        string email
        string password
    }
    TRANSACTION {
        ObjectId _id
        ObjectId user
        string type
        number value
        string category
        string description
        date date
    }
```

Um usuário pode possuir várias transações, enquanto cada transação pertence a um único usuário.

---

## 🔐 Autenticação e segurança

O sistema utiliza diferentes camadas de proteção:

### Senhas

No cadastro, a senha recebida pela API passa por `bcrypt.hash()` antes de ser armazenada.

### JWT

No login, após validar as credenciais, a API gera um token JWT. Esse token é utilizado nas rotas protegidas.

### Middleware de autenticação

As rotas de transações utilizam um middleware que:

1. lê o cabeçalho `Authorization`;
2. extrai o Bearer Token;
3. valida o JWT com `jwt.verify()`;
4. disponibiliza o ID do usuário em `req.userId`;
5. permite o processamento da requisição somente quando a autenticação é válida.

### CORS

O backend utiliza CORS para permitir a comunicação entre frontend e backend em origens diferentes durante o desenvolvimento.

### Variáveis de ambiente

Informações sensíveis, como a URI do MongoDB e o segredo do JWT, devem permanecer no `.env` e nunca serem versionadas.

---

## ⚙️ Configuração do ambiente

### Pré-requisitos

* Node.js instalado
* Git instalado
* MongoDB Atlas configurado (ou instância local do MongoDB)
* Postman para testes da API (opcional, mas recomendado)

### 1. Clone o repositório

```bash
git clone https://github.com/pedro-henriqueholanda/gerenciador-de-tarefas-mern.git
cd gerenciador-de-tarefas-mern
```

### 2. Configure o backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` a partir do `.env.example`:

```env
PORT=3000
MONGO_URI=sua_connection_string_do_mongodb
JWT_SECRET=seu_segredo_jwt
FRONTEND_URL=http://localhost:5173
```

> Nunca publique os valores reais de `MONGO_URI` ou `JWT_SECRET`.

### 3. Inicie o backend

```bash
node src/server.js
```

Quando a configuração estiver correta, o terminal deverá apresentar mensagens semelhantes a:

```text
MongoDB conectado!
Servidor rodando na porta 3000
```

### 4. Configure o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Crie `frontend/.env` a partir do `.env.example`:

```env
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK=false
```

No backend, `FRONTEND_URL` deve ser a **origem exata** do frontend (ex.: `http://localhost:5173`), pois o CORS só libera essa origem. O Vite lê o `.env` apenas ao iniciar: reinicie o `npm run dev` após alterá-lo.

---

## 🐳 Executando com Docker

Com o Docker Desktop instalado e em execução, um único comando na raiz do repositório sobe **MongoDB + API + frontend**:

```bash
docker compose up --build
```

Depois acesse no navegador:

* **Aplicação (frontend): http://localhost:5173**
* **API (backend): http://localhost:3000**

Crie uma conta na tela de cadastro e utilize o painel normalmente.

| Serviço | Porta | Observação |
| --- | --- | --- |
| `frontend` | 5173 | Vite compilado e servido pelo nginx |
| `backend` | 3000 | API Express |
| `mongo` | (interna) | MongoDB 7 local com volume `mongo-data` |

Por padrão, o Docker utiliza o **MongoDB local** em container (`mongo:7`), não sendo necessário configurar nenhum `.env` (o `docker-compose.yml` já define valores padrão de desenvolvimento). Como alternativa, caso queira utilizar o **MongoDB Atlas** ou um segredo próprio, defina `MONGO_URI` e `JWT_SECRET` no ambiente ou em um arquivo `.env` na raiz, ao lado do `docker-compose.yml`.

> `FRONTEND_URL` (CORS do backend) e `VITE_API_URL` (frontend) já vêm alinhados a `localhost:5173` e `localhost:3000`. Se mudar as portas, ajuste os dois.

Para interromper os containers **preservando os volumes e os dados salvos** no MongoDB:

```bash
docker compose stop
```

> ⚠️ **Atenção:** o comando `docker compose down -v` remove os containers **e exclui os volumes**, apagando todos os dados armazenados no banco local.

---

## 🧭 Demonstração sem backend

Para apresentar o frontend sem API nem banco, crie `frontend/.env` com `VITE_USE_MOCK=true`. Login, listagem e CRUD passam a funcionar em memória, com 7 transações fictícias, e o painel exibe o selo "MODO DEMONSTRAÇÃO". Os dados somem ao recarregar a página.

---

## 🔌 API REST

### Autenticação

| Método | Endpoint             | Acesso  | Função                         |
| ------ | -------------------- | ------- | ------------------------------ |
| `POST` | `/api/auth/register` | Público | Cadastrar usuário              |
| `POST` | `/api/auth/login`    | Público | Autenticar usuário e gerar JWT |

### Transações

Todas as rotas abaixo exigem autenticação via Bearer Token.

| Método   | Endpoint                | Função                       |
| -------- | ----------------------- | ---------------------------- |
| `POST`   | `/api/transactions`     | Criar transação              |
| `GET`    | `/api/transactions`     | Listar transações do usuário |
| `GET`    | `/api/transactions/:id` | Buscar uma transação         |
| `PUT`    | `/api/transactions/:id` | Atualizar transação          |
| `DELETE` | `/api/transactions/:id` | Excluir transação            |

---

## 🧪 Exemplos de requisições

### Cadastro

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "Usuário Teste",
  "email": "usuario@teste.com",
  "password": "123456"
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "usuario@teste.com",
  "password": "123456"
}
```

Resposta esperada:

```json
{
  "token": "JWT_GERADO_PELO_BACKEND"
}
```

### Criar transação

```http
POST /api/transactions
Authorization: Bearer SEU_TOKEN
Content-Type: application/json
```

```json
{
  "type": "entrada",
  "value": 1500,
  "category": "Salário",
  "description": "Pagamento",
  "date": "2026-09-10"
}
```

### Atualizar transação

```http
PUT /api/transactions/ID_DA_TRANSACAO
Authorization: Bearer SEU_TOKEN
Content-Type: application/json
```

```json
{
  "type": "saida",
  "value": 500,
  "category": "Alimentação",
  "description": "Mercado",
  "date": "2026-09-10"
}
```

### Excluir transação

```http
DELETE /api/transactions/ID_DA_TRANSACAO
Authorization: Bearer SEU_TOKEN
```

---

## 🧪 Testes da API com Postman

O backend foi desenvolvido para ser validado inicialmente de forma independente do frontend.

Fluxo recomendado de testes:

```text
Cadastro
   ↓
Login
   ↓
Obter JWT
   ↓
Criar transação
   ↓
Listar transações
   ↓
Buscar por ID
   ↓
Atualizar
   ↓
Excluir
```

Para rotas protegidas, utilize no Postman:

```text
Authorization
→ Type: Bearer Token
→ Token: SEU_JWT
```

---

## 🖥️ Frontend

O frontend utiliza React e organiza a aplicação em páginas, componentes, contexto de autenticação e camada de comunicação com a API.

### Principais responsabilidades

* **Login:** autenticação do usuário e recebimento do JWT.
* **Cadastro:** criação de novos usuários.
* **Dashboard:** visualização e gerenciamento das transações.
* **AuthContext:** gerenciamento global da autenticação.
* **api.js:** instância do Axios e inclusão automática do JWT nas requisições.

### Comunicação com a API

O Axios utiliza uma variável de ambiente para definir a URL base da API e um interceptor para adicionar automaticamente:

```http
Authorization: Bearer SEU_TOKEN
```

Esse mecanismo evita repetir a lógica de autenticação em cada chamada HTTP.

---

## 🔄 Fluxo completo da aplicação

```mermaid
flowchart TD
    A[Usuário] --> B[React]
    B --> C{Autenticado?}
    C -->|Não| D[Login / Cadastro]
    D --> E[POST /api/auth/...]
    E --> F[Express]
    F --> G[MongoDB]
    E --> H[JWT]
    H --> B
    C -->|Sim| I[Dashboard]
    I --> J[Axios]
    J --> K[Authorization: Bearer JWT]
    K --> L[authMiddleware]
    L --> M[Transaction Controller]
    M --> N[Mongoose]
    N --> G
    G --> N
    N --> M
    M --> J
    J --> I
```

---

## 🛡️ Boas práticas adotadas

* Separação de responsabilidades entre routes, controllers, models e middlewares.
* Uso de variáveis de ambiente para configurações sensíveis.
* Senhas armazenadas com hash.
* Rotas de transações protegidas por JWT.
* Relação explícita entre transações e usuários.
* Validações no schema Mongoose.
* Uso de CORS.
* Testes da API independentes do frontend.
* Controle de versão com Git e branches por funcionalidade/correção.

---

## 🐛 Problemas comuns

### MongoDB Atlas não conecta

Verifique:

* se `MONGO_URI` está correta;
* se o cluster está ativo;
* se o usuário do banco possui as permissões necessárias;
* se o IP atual está autorizado na **IP Access List** do Atlas;
* se a rede atual consegue resolver os registros DNS/SRV utilizados pelo `mongodb+srv`.

Em ambientes institucionais, redes ou DNS podem interferir na resolução do host do MongoDB Atlas.

### API não responde em `localhost`

Confirme se o backend está em execução e se a porta configurada em `PORT` corresponde à URL usada pelo frontend.

### Erro de autenticação

Confirme se:

```text
Authorization: Bearer SEU_TOKEN
```

está sendo enviado e se o token ainda é válido.

---

## 🌿 Controle de versão

O projeto utiliza GitHub para colaboração entre os integrantes.

Fluxo recomendado:

```text
main
 ├── feat/...
 ├── fix/...
 └── chore/...
```

Cada alteração relevante deve ser desenvolvida em uma branch própria, testada e enviada por Pull Request antes de ser incorporada à branch principal.

---

## 👥 Integrantes

* Pedro Henrique Holanda de Oliveira Bezerra — Responsável pelo frontend
* Antonio Guilherme Viana Silva — Responsável pelo backend

---

## 📚 Contexto acadêmico

Projeto desenvolvido para a disciplina de Desenvolvimento Web, aplicando conceitos de:

* desenvolvimento de API REST;
* integração entre frontend e backend;
* autenticação e autorização;
* persistência em banco de dados;
* arquitetura em camadas;
* segurança básica de aplicações web;
* controle de versão e colaboração com Git/GitHub.

---

## 📄 Licença

Consulte o arquivo `LICENSE` presente na raiz do repositório.

---

## 🚀 Estado da entrega e melhorias futuras

* ✅ Integração completa entre Frontend, API REST e MongoDB concluída.
* ✅ Testes funcionais de cadastro, login (JWT) e CRUD de transações validados com sucesso em execução limpa via Docker Compose.
* 📌 **Possíveis evoluções futuras:** filtro por período e resumo por categoria no painel.


---

## 🎨 Atividade: Design e Componentização Front-end com IA

O frontend é uma SPA de **gerenciamento de transações financeiras** ("finflow"), construída com **React e Tailwind CSS**, com hierarquia visual clara, responsividade, componentes reutilizáveis e dados simulados para demonstração. Todo o estilo usa classes utilitárias do Tailwind; os tokens de cor e fonte ficam em `frontend/src/index.css` (`@theme`).

### Planejamento visual e arquitetura

A tela foi organizada em três regiões:

- **Sidebar:** marca e filtros Todas, Entradas e Saídas, com contadores.
- **Header:** busca, botão "Nova transação", selo de modo demonstração e saída da conta.
- **Conteúdo principal:** saudação, indicadores (saldo, entradas, saídas, total) e lista de cartões.

O wireframe e as capturas geradas estão em `frontend/docs/images/`.

### Componentes React

| Componente | Responsabilidade |
| --- | --- |
| `Sidebar` | Navegação e filtros da lista |
| `Header` | Busca, criação e ações do usuário |
| `StatCard` | Indicadores resumidos |
| `TransactionCard` | Exibição e ações (editar/excluir) de uma transação |
| `TransactionFormModal` | Formulário de criar e editar |
| `ConfirmDialog` | Confirmação de exclusão (substitui `window.confirm`) |
| `SkeletonList` | Estado de carregamento da lista |
| `AuthLayout` / `FormField` | Moldura e campos validados de login e cadastro |
| `Dashboard` | Estado, filtros e composição da página |

Os componentes recebem dados e callbacks por props; o `Dashboard` concentra o estado.

### Dados simulados e renderização

`frontend/src/data/transacoesMock.js` fornece sete transações fictícias (identificador, tipo, valor, categoria, descrição e data). Com `VITE_USE_MOCK=true`, o serviço `transactionMock.js` mantém esses dados em memória e o `Dashboard` renderiza a lista com `.map()` e `key={transacao._id}`. Em modo normal, os mesmos componentes consomem a API real através de `transactionService.js`.

### Ferramentas de IA e prompts

| Etapa | Ferramenta | Resultado |
| --- | --- | --- |
| Wireframe | Excalidraw | `frontend/docs/images/wireframe-gerenciador-transacoes.png` |
| Referência visual | Galileo AI | `frontend/docs/images/dashboard.png` |
| Componentes React + Tailwind | v0 da Vercel | `transactioncard.png`, `modal.png` e código-base |
| Integração, refino e testes | Claude (Anthropic), via Claude Code | Serviços de API, validação, acessibilidade e Tailwind |

Os cinco prompts, na ordem do fluxo, estão em [docs/PROMPTS-IA.md](./docs/PROMPTS-IA.md). Exemplo (prompt 2, v0):

> Crie um componente React funcional chamado TransactionCard usando Tailwind CSS. Props: transacao ({ _id, type: "entrada" | "saida", value, category, description, date }), onEditar(transacao) e onExcluir(transacao). Mostre um ícone do tipo, a categoria com um selo Entrada (verde) ou Saída (vermelho), a descrição, a data em dd/mm/aaaa e o valor em reais com sinal. Inclua botões de editar e excluir com aria-label e foco visível. Sem dados fixos dentro do componente: tudo vem por props.

### Captura de tela

Painel em modo demonstração (`VITE_USE_MOCK=true`):

![Painel de transações](./frontend/docs/images/app-dashboard.png)

Tela de login:

![Tela de login](./frontend/docs/images/app-login.png)

Maquete gerada com IA que serviu de referência visual: [dashboard.png](./frontend/docs/images/dashboard.png).

### Como executar

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Documento de planejamento

O esboço da interface, a árvore de componentes, as responsabilidades e os critérios de UX/acessibilidade estão em [frontend/docs/arquitetura-frontend.md](./frontend/docs/arquitetura-frontend.md). O plano de sprints está em [docs/PLANO-SPRINTS.md](./docs/PLANO-SPRINTS.md) e o material de apoio da demonstração está em [docs/ROTEIRO-DEMO.md](./docs/ROTEIRO-DEMO.md).
