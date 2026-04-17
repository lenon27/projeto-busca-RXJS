# Busca de usuários com RxJS

Projeto desenvolvido em Angular com foco em busca reativa de usuários, utilizando componentes standalone, operadores RxJS em uso real, gerenciamento correto de subscriptions e testes unitários com alta cobertura.

## Objetivo do projeto

Este projeto foi criado para atender requisitos técnicos envolvendo:

- uso real de operadores RxJS
- componentes standalone
- prevenção de memory leaks
- testes unitários com cobertura acima de 60%

A aplicação permite buscar usuários por nome, e-mail, cidade ou empresa, exibindo os resultados em tela de forma reativa.

---

## Requisitos atendidos

### 1. Operadores RxJS além de `map` e `tap`
Foram utilizados no fluxo real de busca:

- `debounceTime`
- `distinctUntilChanged`
- `switchMap`
- `catchError`

Esses operadores foram aplicados para controlar a digitação do usuário, evitar buscas desnecessárias, cancelar buscas antigas e tratar erros sem quebrar a aplicação.

### 2. Componentes standalone
O projeto foi construído com Angular moderno, utilizando componentes standalone, sem necessidade de `AppModule`.

### 3. Subscriptions sem memory leaks
O gerenciamento das subscriptions foi feito com:

- `takeUntilDestroyed`

Dessa forma, as inscrições são encerradas automaticamente quando o componente é destruído, evitando vazamento de memória.

### 4. Cobertura de testes acima de 60%
Foram implementados testes unitários para:

- componente principal de busca
- service responsável pelos dados

A cobertura final ficou acima de 95%, superando com folga o mínimo solicitado.

---

## Tecnologias utilizadas

- Angular
- TypeScript
- RxJS
- Reactive Forms
- HttpClient
- Vitest
- CSS

---

## Funcionalidades

- campo de busca reativa
- filtro por nome, e-mail, cidade ou empresa
- exibição de loading
- tratamento de erro
- total de usuários encontrados
- botão para limpar busca
- listagem dinâmica dos usuários

---

## Estrutura do projeto

src/
  app/
    features/
      user-search/
        user-search.component.ts
        user-search.component.html
        user-search.component.css
        user-search.component.spec.ts
    models/
      user.model.ts
    services/
      user.service.ts
      user.service.spec.ts
    app.ts
    app.html
    app.css
    app.config.ts
    app.routes.ts
    app.spec.ts

public/
  users.json

  ### Como abrir e rodar o projeto

### 1. Clonar o repositório
git clone LINK_DO_SEU_REPOSITORIO

### 2. Entrar na pasta do projeto
cd rxjs-user-search

### 3. Instalar as dependências
npm install

### 4. Rodar o projeto
ng serve

### 5. Abrir no navegador
http://localhost:4200

### Como rodar os testes
ng test

### Como verificar a cobertura de testes
ng test --coverage

### Após executar, o relatório de cobertura será gerado na pasta:

coverage/