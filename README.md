# Momentum

Momentum é uma aplicação de gerenciamento de tarefas criada para um teste técnico front-end em React.

O projeto permite criar, listar, filtrar, concluir, editar e excluir tarefas, com uma interface responsiva, persistência local e alguns diferenciais de experiência para deixar o produto mais próximo de uma aplicação real.

## Funcionalidades

- Listagem de tarefas
- Cadastro de tarefas com título obrigatório
- Descrição opcional
- Data opcional para organizar tarefas por prazo
- Validação visual no formulário
- Marcar tarefa como concluída ou pendente
- Editar tarefa
- Excluir tarefa com confirmação
- Filtros por todas, pendentes e concluídas
- Agrupamento por atrasadas, hoje, amanhã, datas futuras e pendentes sem data
- Estado vazio para cada filtro
- Resumo de progresso com contadores animados
- Perfil simples com nome salvo localmente
- Menu de preferências para editar nome, limpar tarefas, limpar dados e ver sobre
- Persistência em `localStorage`

## Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Plus Jakarta Sans
- Hooks nativos do React
- localStorage

## Link

https://usemomentum.vercel.app/

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Decisões técnicas

- O estado das tarefas fica centralizado no hook `useTasks`.
- O nome do perfil fica isolado no hook `useProfile`.
- A persistência em `localStorage` fica concentrada em `utils/storage.ts`.
- As funções de data ficam isoladas em `utils/date.ts`.
- Os componentes foram separados por responsabilidade para facilitar manutenção.
- O projeto usa TypeScript para manter o modelo de tarefa explícito.
- Framer Motion é usado para transições, remoção de itens, hover, barra de progresso e contadores animados.
- Lucide React padroniza a iconografia.

## Modelo da tarefa

```ts
type Task = {
  id: string
  title: string
  description: string
  dueDate: string
  completed: boolean
  createdAt: string
}
```

`dueDate` é opcional e fica como string vazia quando a tarefa não possui prazo.

## Persistência

As tarefas e o nome do perfil são salvos no navegador usando `localStorage`.

Não há backend, API externa, Redux, Zustand ou React Query.

## Screenshot 

Print mostrando todas as features de tasks

<img width="1689" height="1334" alt="image" src="https://github.com/user-attachments/assets/55b6fddd-16d0-412d-a4db-f9a645e7b21b" />

