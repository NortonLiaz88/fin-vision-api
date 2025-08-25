# FinApp API Backend

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Este é o backend do projeto FinApp, responsável por servir os dados financeiros processados pelo pipeline de engenharia de dados. A API é construída com **NestJS** e utiliza **GraphQL** para fornecer uma interface de dados flexível e eficiente para o aplicativo móvel.

## Propósito

O papel desta API é atuar como a ponte entre o Data Lake (onde os dados processados são armazenados) e o frontend. Ela expõe os resultados das análises complexas (como médias móveis, análise de sentimento, etc.) de forma simples e performática.

## Pilha de Tecnologias (Tech Stack)

* **Framework:** [NestJS](https://nestjs.com/) (baseado em TypeScript e Node.js)
* **API:** [GraphQL](https://graphql.org/) com [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
* **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
* **Qualidade de Código:** [ESLint](https://eslint.org/) e [Prettier](https://prettier.io/)
* **Gerenciador de Pacotes:** [Yarn (Plug'n'Play)](https://yarnpkg.com/features/pnp)

---

## Como Começar

Siga os passos abaixo para configurar e executar o servidor da API localmente.

### Pré-requisitos

* [Node.js](https://nodejs.org/en/) (versão 20.x LTS recomendada)
* [Yarn](https://yarnpkg.com/getting-started/install)
* [Docker](https://www.docker.com/products/docker-desktop/) (para integração com o restante da infraestrutura)
* Um editor de código, como o [Visual Studio Code](https://code.visualstudio.com/).

### Instalação

1.  **Navegue até a pasta da API:**
    ```bash
    cd api
    ```

2.  **Configure as variáveis de ambiente:**
    * Crie uma cópia do arquivo `.env.example` e renomeie para `.env`.
    * Adicione suas chaves de API. Elas serão usadas pelos serviços para se comunicar com as fontes de dados.
    ```env
    ALPHA_VANTAGE_API_KEY=SUA_CHAVE_ALPHA_VANTAGE
    FINNHUB_API_KEY=SUA_CHAVE_FINNHUB
    ```

3.  **Instale as dependências:**
    * O Yarn irá instalar as dependências usando o modo Plug'n'Play.
    ```bash
    yarn install
    ```

4.  **(Apenas na primeira vez) Configure o VS Code:**
    * Para que o VS Code reconheça as dependências do PnP, rode o seguinte comando:
    ```bash
    yarn dlx @yarnpkg/sdks vscode
    ```
    * Depois, reinicie o VS Code (`Ctrl+Shift+P` ou `Cmd+Shift+P` e digite `Reload Window`).

---

## Executando a Aplicação

### Modo de Desenvolvimento

Para iniciar o servidor em modo de desenvolvimento com hot-reloading (reinicia automaticamente a cada alteração no código):

```bash
yarn run start:dev