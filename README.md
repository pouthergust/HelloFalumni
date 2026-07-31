# Falumni

Aplicação web para gestão de cursos, turmas, períodos e alunos, com autenticação via Firebase e foco em operação administrativa.

## Stack

- React 17
- TypeScript
- React Router DOM 6
- Firebase Auth
- Firebase Realtime Database
- Firebase Hosting

## Funcionalidades atuais

- Login com e-mail/senha e Google
- Rotas protegidas para áreas autenticadas
- Cadastro de cursos, períodos, turmas e alunos
- Listagens com busca para cursos, turmas e alunos
- Dashboard inicial com turmas e mensalidades próximas

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as chaves do Firebase:

```bash
REACT_APP_API_KEY=
REACT_APP_AUTH_DOMAIN=
REACT_APP_DATABASE_URL=
REACT_APP_PROJECT_ID=
REACT_APP_STORAGE_BUCKET=
REACT_APP_MENSSAGING_SENDER_ID=
REACT_APP_APP_ID=
REACT_APP_MEASUREMENT_ID=
```

## Como rodar

Instale as dependências:

```bash
yarn install
```

Inicie o ambiente de desenvolvimento:

```bash
yarn start
```

Rode os testes:

```bash
CI=true yarn test --watchAll=false
```

Gere o build de produção:

```bash
yarn build
```

## Estrutura de dados

O domínio é persistido no Realtime Database em quatro coleções principais:

- `classes`
- `periods`
- `rooms`
- `students`

Cada registro é salvo com `adminId`, vinculado ao usuário autenticado.

## Deploy

```bash
firebase deploy --only hosting:falumni
```
