# Ferramentas de IA e prompts utilizados

Documento da atividade "Design e Componentização Front-end com IA". Reúne as ferramentas usadas, os prompts na ordem do fluxo e como cada resultado entrou no projeto.

> **Atenção (conferir antes de entregar):** os textos abaixo estão no domínio de **transações financeiras** (finflow). Se o texto que você de fato enviou ao Galileo AI ou ao v0 foi diferente, substitua pelo original, copiando do histórico de cada ferramenta, e cole o link da conversa na coluna "Evidência". Não afirme no relatório o que não foi executado.

## Fluxo de trabalho

| Etapa | Ferramenta | Entrada | Resultado no projeto |
| --- | --- | --- | --- |
| 1. Wireframe | Excalidraw | Estrutura das regiões e componentes | `frontend/docs/images/wireframe-gerenciador-transacoes.png` |
| 2. Referência visual | Galileo AI (prompt 1) | Descrição da tela completa | `frontend/docs/images/dashboard.png` |
| 3. Componentes React + Tailwind | v0 da Vercel (prompts 2 e 3) | Descrição de cada componente | `transactioncard.png`, `modal.png` e código-base dos componentes |
| 4. Integração e refino | Claude (Anthropic), via Claude Code | Pedidos de adaptação e revisão (prompts 4 e 5) | Serviços de API, validação, acessibilidade, Tailwind e testes |

Evidência de cada geração (link da conversa ou captura): _preencher_.

## Prompt 1 — Tela completa do dashboard (Galileo AI)

```text
Crie um dashboard web responsivo para um gerenciador financeiro pessoal chamado Finflow.
Estilo SaaS limpo e moderno: fundo cinza muito claro, cartões brancos com bordas suaves,
detalhes em roxo (#7968df), tipografia DM Sans e bastante espaço em branco.

Estrutura:
- Sidebar à esquerda com a marca, um seletor de espaço de trabalho ("Minhas finanças") e os
  filtros "Todas as transações", "Entradas" e "Saídas", cada um com contador.
- Cabeçalho com campo de busca, botão "Nova transação" e o perfil do usuário com botão de sair.
- Área de boas-vindas: "Suas finanças, sob controle."
- Quatro indicadores: Saldo atual, Entradas, Saídas e Transações.
- Lista de transações em cartões: categoria, selo Entrada/Saída, descrição, data e valor em
  reais (verde para entradas, vermelho para saídas), com ações de editar e excluir.

Use dados realistas em português (Salário, Mercado, Aluguel, Freelance, Transporte).
Priorize legibilidade, hierarquia visual e acessibilidade.
```

## Prompt 2 — Componente TransactionCard (v0)

```text
Crie um componente React funcional chamado TransactionCard usando Tailwind CSS.
Props: transacao ({ _id, type: "entrada" | "saida", value, category, description, date }),
onEditar(transacao) e onExcluir(transacao).

Mostre um ícone do tipo (seta para baixo-esquerda para entrada, para cima-direita para saída),
a categoria em destaque com um selo "Entrada" (verde) ou "Saída" (vermelho), a descrição (ou
"Sem descrição"), a data em dd/mm/aaaa e o valor em reais com sinal (+ ou −).
Inclua botões de editar (✎) e excluir (×) com aria-label e foco visível.
Em telas pequenas, esconda o ícone e deixe as ações quebrarem para a linha de baixo.
Sem dados fixos dentro do componente: tudo vem por props.
```

## Prompt 3 — Modal de criar/editar transação (v0)

```text
Crie um componente React TransactionFormModal usando Tailwind CSS, reutilizável para criar e
editar. Props: transacao (null para criar), onFechar() e onSalvar(dados) assíncrono.

Campos controlados: Tipo (entrada/saída), Valor (R$, número maior que zero), Categoria
(máx. 50 caracteres), Data (padrão: hoje) e Descrição opcional (máx. 100 caracteres).
Se onSalvar lançar erro, o modal continua aberto e mostra a mensagem em um alerta.
Acessível: role="dialog", aria-modal, título associado, foco inicial no valor, fechar com Esc
ou clique no fundo. Botões "Cancelar" e "Registrar transação"/"Salvar alterações".
No celular, os botões ocupam a largura toda e os campos ficam em uma coluna.
```

## Prompt 4 — Adaptação ao domínio e integração (Claude)

```text
O frontend foi gerado com o visual de gerenciador de tarefas, mas o backend da dupla é de
transações financeiras (usuário e transação, JWT). Adapte os componentes ao domínio de
transações e integre com a API via axios: CRUD completo, saldo e totais calculados, filtros e
busca. Trate o Decimal128 do Mongoose ({ "$numberDecimal": "..." }), datas em UTC, erros de
validação do backend, API fora do ar e sessão expirada (401). Mantenha um modo demonstração
com dados simulados renderizados com .map() e key.
```

## Prompt 5 — Revisão, acabamento e Tailwind (Claude)

```text
Revise a implementação React procurando problemas de componentização, acessibilidade,
responsividade, uso de key em listas e atualização imutável do estado. Adicione validação por
campo nos formulários, modal de confirmação no lugar de window.confirm, estados de carregamento
e layout responsivo. Migre todo o CSS manual para classes utilitárias do Tailwind, mantendo a
aparência, e corrija links que recarregam a página. Preserve a integração com autenticação e rotas.
```

## Como o resultado foi verificado

- `npm run build` e `npm run lint` sem erros.
- Roteiro automatizado em navegador (55 verificações) cobrindo login, cadastro, CRUD, validações, estados de erro, responsividade (375 e 768 px) e modo demonstração.
- Comparação visual antes e depois da migração para Tailwind (diferença menor que 4% dos pixels em todas as telas, causada por arredondamentos de espaçamento).
