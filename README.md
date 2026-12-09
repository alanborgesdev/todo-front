# Todo Front

Aplicação de lista de tarefas feita com React, TypeScript e Vite, integrada a uma API REST própria (`todo-api`) que guarda os dados em um banco PostgreSQL.

Projeto de estudo do curso DevQuest.

## Funcionalidades

- Listar as tarefas salvas no banco
- Adicionar uma nova tarefa
- Marcar e desmarcar uma tarefa como concluída
- Remover uma tarefa
- Limpar todas as tarefas concluídas (**Clear Completed**)
- Filtrar a lista por **All**, **Active** e **Completed**

Todas as alterações são salvas na API, então continuam ao recarregar a página.

## Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS

## Integração com a API

O front consome o back-end `todo-api` em `http://localhost:3000`:

| Ação na tela | Chamada à API |
|---|---|
| Carregar a lista | `GET /todos` |
| Adicionar tarefa | `POST /todos` |
| Marcar ou desmarcar | `PATCH /todos/:id` |
| Remover uma tarefa | `DELETE /todos/:id` |
| Clear Completed | `DELETE /todos/:id` para cada tarefa concluída |

A API usa os nomes `title` e `done`, e o front usa `text` e `completed`. A tradução entre os dois formatos é feita no hook `useTodo`.

## Como rodar

**Pré-requisito:** a [`todo-api`](https://github.com/alanborgesdev/todo-api) precisa estar rodando em `http://localhost:3000`.

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/alanborgesdev/todo-front.git
   cd todo-front
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o projeto:

   ```bash
   npm run dev
   ```

O front abre em `http://localhost:5173`.

## Estrutura principal

```
src/
├── components/   # TodoContainer, TodoForm, TodoHeader, TodoList
├── hooks/
│   └── useTodo.ts   # estado da lista e chamadas à API
└── App.tsx
```

## Aprendizados

- Consumo de API com `fetch` (`GET`, `POST`, `PATCH` e `DELETE`).
- Conversão entre o formato da API e o formato usado na tela.
- Esperar várias requisições com `Promise.all`.
- CORS entre duas origens (front na porta 5173 e API na 3000).
