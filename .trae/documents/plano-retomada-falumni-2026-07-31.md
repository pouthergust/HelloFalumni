# Plano de retomada do desenvolvimento do Falumni

## Resumo

O projeto já tem uma base navegável em React + TypeScript com autenticação via Firebase e rotas principais para login, home, listagens e cadastros. O estado atual, porém, ainda é de protótipo: parte importante do domínio continua mockada, existem inconsistências entre navegação e roteamento, formulários não persistem dados do negócio, e os testes/documentação não refletem a aplicação real.

Minha sugestão é retomar o desenvolvimento em quatro frentes, nesta ordem:

1. estabilizar navegação e autenticação;
2. definir e implementar a camada de dados do domínio;
3. concluir fluxos de cadastro e listagem;
4. atualizar testes e documentação mínima.

Essa ordem reduz retrabalho porque primeiro corrige a base de navegação e sessão, depois organiza a persistência, e só então fecha as telas que dependem desses contratos.

## Análise do estado atual

### Stack e infraestrutura

- O app usa React 17 + TypeScript + `react-scripts`, conforme `package.json`.
- O roteamento está em `src/App.tsx`, usando `react-router-dom` v6.
- O Firebase é inicializado em `src/services/firebase.ts`.
- Há configuração de Hosting e Realtime Database em `firebase.json` e `database.rules.json`.
- Não encontrei uso real de Realtime Database ou Firestore no código; hoje o Firebase está sendo usado na prática apenas para autenticação.

### O que já está funcional

- O fluxo de entrada existe em `src/pages/Login.tsx` e `src/components/forms/formLogin.tsx`.
- O cadastro de usuário existe em `src/components/forms/formSignUp.tsx`.
- A estrutura de páginas e formulários está organizada em `src/pages` e `src/components/forms`.
- Os modelos de domínio já foram esboçados em `src/models/forms/Class.ts`, `src/models/forms/Room.ts`, `src/models/forms/Student.ts`, `src/models/forms/Period.ts` e `src/models/forms/User.ts`.

### Principais lacunas encontradas

- A navegação lateral aponta para rotas diferentes das rotas reais declaradas:
  - `src/components/Nav/index.tsx` usa `/alunos`, `/cursos` e `/turmas`;
  - `src/App.tsx` expõe `/lista/alunos`, `/lista/cursos` e `/lista/turmas`.
- A home mistura caminhos corretos e incorretos:
  - `src/components/Rooms/index.tsx` usa `/lista/turmas`;
  - `src/components/Students/index.tsx` usa `/alunos`.
- As listagens ainda estão incompletas:
  - `src/pages/StudentsListing.tsx` e `src/pages/CoursesListing.tsx` são placeholders;
  - `src/components/lists/RoomsList.tsx` ainda tem ações com `console.log('needs to implement')`.
- Os dados exibidos na home são estáticos:
  - `src/components/Rooms/index.tsx` usa array local de turmas;
  - `src/components/Students/index.tsx` usa array local de alunos/mensalidades.
- O formulário de cursos ainda não salva nada:
  - `src/components/forms/formClass.tsx` apenas faz `console.log(course)`.
- O controle de autenticação está frágil:
  - `src/App.tsx` usa `sessionStorage.user || getAuth().currentUser`;
  - `src/pages/Login.tsx` grava `sessionStorage`;
  - `src/components/forms/formLogin.tsx` usa `browserLocalPersistence`, o que cria duplicidade de fonte de verdade da sessão.
- A UI do usuário no menu está hardcoded:
  - `src/components/Nav/index.tsx` mostra “Olá, Fabiana” e “Professora”.
- O teste existente não representa o produto:
  - `src/App.test.tsx` ainda é o teste padrão do Create React App procurando “learn react”.
- A documentação atual é insuficiente:
  - `README.md` só cobre instalação do Firebase e deploy.

### Leitura de produto inferida pelo código

Pelo modelo e pelos nomes das rotas, o produto parece ser um sistema de gestão para cursos/turmas/alunos, com foco em:

- cadastro de cursos;
- organização de turmas por dia/período;
- matrícula e acompanhamento de alunos;
- acompanhamento de mensalidades ou vencimentos;
- acesso autenticado para uso administrativo.

Essa leitura é consistente com `database.rules.json`, que já prevê uma hierarquia `classes -> rooms -> students`.

## Mudanças propostas

### Fase 1: estabilizar navegação e autenticação

**Objetivo**

Corrigir a base de experiência do app para que todo fluxo principal seja navegável e previsível antes de avançar nas funcionalidades de negócio.

**Arquivos-alvo**

- `src/App.tsx`
- `src/components/Nav/index.tsx`
- `src/components/Students/index.tsx`
- `src/pages/Login.tsx`
- `src/components/forms/formLogin.tsx`

**O que mudar**

- Unificar todos os links de listagem para as rotas reais em `/lista/*`.
- Revisar o wrapper `PrivateRoutes` para usar uma única fonte de verdade de autenticação.
- Remover dependência manual de `sessionStorage` onde ela for redundante com a persistência do Firebase Auth.
- Ajustar redirecionamentos de login para depender do estado de autenticação de forma consistente.

**Por que começar aqui**

Sem essa correção, qualquer retomada das funcionalidades de domínio tende a mascarar erros básicos de fluxo e criar retrabalho de integração.

### Fase 2: definir a camada de dados do domínio

**Objetivo**

Sair do estado de protótipo e estabelecer como cursos, turmas, períodos e alunos serão persistidos e lidos.

**Arquivos-alvo**

- `src/services/firebase.ts`
- `src/models/forms/Class.ts`
- `src/models/forms/Room.ts`
- `src/models/forms/Student.ts`
- `src/models/forms/Period.ts`
- `database.rules.json`

**O que mudar**

- Decidir explicitamente se o domínio será persistido no Realtime Database já configurado.
- Criar uma camada de acesso a dados em `src/services` para:
  - criar curso;
  - criar turma;
  - criar aluno;
  - listar cursos;
  - listar turmas;
  - listar alunos.
- Revisar os modelos para alinhar nomes, tipos e campos com a estrutura persistida.
- Garantir que o identificador do usuário autenticado esteja conectado à regra de autorização prevista em `database.rules.json`.

**Decisão recomendada**

- Continuar com Realtime Database no curto prazo, porque:
  - o projeto já possui `databaseURL`;
  - já existe `database.rules.json`;
  - a hierarquia do domínio foi pensada nesse formato.

**Por que esta fase vem antes das telas finais**

Hoje os formulários e listagens não têm contrato de dados real. Implementar UI final antes disso aumenta o risco de retrabalho de modelagem e integração.

### Fase 3: concluir fluxos de cadastro e listagem

**Objetivo**

Transformar o domínio em funcionalidades completas e utilizáveis.

**Arquivos-alvo**

- `src/components/forms/formClass.tsx`
- `src/components/forms/formRoom.tsx`
- `src/components/forms/formStudent.tsx`
- `src/components/forms/formPeriod.tsx`
- `src/pages/RoomsListing.tsx`
- `src/pages/StudentsListing.tsx`
- `src/pages/CoursesListing.tsx`
- `src/components/lists/RoomsList.tsx`
- `src/pages/Listing.tsx`

**O que mudar**

- Fazer os formulários persistirem dados reais via camada de serviços.
- Substituir placeholders das páginas de listagem por listagens reais.
- Implementar estados mínimos de carregamento, vazio e erro.
- Tornar `Listing.tsx` contextual:
  - título dinâmico conforme a rota;
  - busca coerente com a entidade listada;
  - remoção de logs de depuração.
- Completar as ações das listas:
  - visualizar;
  - editar;
  - eventualmente excluir, se entrar no escopo.

**Ordem recomendada dentro desta fase**

1. curso;
2. turma;
3. aluno;
4. período.

**Justificativa**

- `Room` depende de `Class` e `Period`;
- `Student` depende de `Room` e informações financeiras;
- essa sequência respeita as dependências já sugeridas pelos modelos.

### Fase 4: melhorar a home e a experiência do usuário

**Objetivo**

Substituir a sensação de protótipo por um painel inicial realmente útil para o uso diário.

**Arquivos-alvo**

- `src/pages/Home.tsx`
- `src/components/Rooms/index.tsx`
- `src/components/Students/index.tsx`
- `src/components/Nav/index.tsx`

**O que mudar**

- Trocar listas estáticas por dados reais.
- Exibir nome do usuário autenticado em vez de texto fixo.
- Definir o papel da home:
  - resumo operacional com próximas turmas;
  - próximos vencimentos/mensalidades;
  - atalhos para cadastros e listagens.

**Sugestão de escopo enxuto**

- manter a home como dashboard simples;
- não tentar transformar a home em tela de CRUD completa.

### Fase 5: alinhar qualidade mínima, testes e documentação

**Objetivo**

Deixar a base pronta para continuar evoluindo com menos regressão e mais clareza para quem retomar depois.

**Arquivos-alvo**

- `src/App.test.tsx`
- `README.md`
- `public/index.html`
- arquivos alterados nas fases anteriores

**O que mudar**

- Remover o teste legado do CRA e criar testes focados nos fluxos principais:
  - renderização das rotas principais;
  - proteção de rota privada;
  - navegação para listagens corretas.
- Atualizar metadados básicos da aplicação em `public/index.html`.
- Expandir `README.md` com:
  - visão geral do produto;
  - stack;
  - configuração de ambiente;
  - como rodar;
  - como a estrutura de dados está organizada.

## Sugestão objetiva de por onde retomar

Se a intenção for voltar a desenvolver agora com o máximo de impacto e o mínimo de dispersão, eu retomaria exatamente assim:

1. corrigir rotas e navegação quebradas;
2. consolidar autenticação sem duplicidade entre Firebase Auth e `sessionStorage`;
3. implementar persistência real de cursos;
4. implementar listagem real de cursos;
5. usar esse mesmo padrão para turmas;
6. só depois fechar o fluxo de alunos;
7. por último, refinar dashboard, testes e documentação.

## Assunções e decisões

- O projeto continuará em React + TypeScript + Firebase, sem migração de stack nesta etapa.
- A prioridade é concluir fluxos reais antes de modernizar a base tecnológica.
- O Realtime Database é a opção mais coerente para a retomada de curto prazo, dado o estado atual do repositório.
- Não considerei redesign visual, refatoração ampla de CSS nem troca de CRA como prioridade imediata.
- A funcionalidade “mensalidades próximas” ainda precisa de definição de regra de negócio, mas isso não bloqueia a retomada da base CRUD.

## Verificação sugerida

Quando a execução começar, validar nesta ordem:

1. login com e-mail/senha e login com Google;
2. redirecionamento correto para `/home`;
3. proteção das rotas privadas sem depender de refresh;
4. navegação correta para `/lista/alunos`, `/lista/turmas` e `/lista/cursos`;
5. criação e leitura de cursos;
6. criação e leitura de turmas associadas a curso/período;
7. criação e leitura de alunos associados a turma;
8. substituição completa dos dados mockados da home;
9. testes automatizados básicos passando.

## Resultado esperado da retomada

Ao fim dessa retomada, o projeto deve sair de “protótipo navegável” para “MVP funcional de gestão”, com:

- autenticação consistente;
- rotas coerentes;
- dados persistidos de verdade;
- listagens úteis;
- dashboard inicial conectado ao domínio;
- documentação e testes mínimos para seguir evoluindo.
