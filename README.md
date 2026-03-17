# 📚 API de Gestão de Cursos (Node.js + Knex)

Este projeto é uma API RESTful desenvolvida em Node.js e Express, utilizando TypeScript. O foco principal é o uso do **Query Builder Knex.js** para gerenciar um banco de dados SQLite, criando uma estrutura escalável e profissional.

---

## 🛠️ Tecnologias Utilizadas

* **Node.js & Express:** Servidor e roteamento.
* **TypeScript:** Tipagem estática e segurança.
* **Knex.js:** Query Builder para comunicação com o banco.
* **SQLite3:** Banco de dados relacional baseado em arquivo.
* **TSX:** Executor de TypeScript ultra-rápido.

---

## 💻 Compatibilidade de Sistema (Atenção!)

Este projeto foi desenvolvido e configurado em um ambiente **Windows**. 

No Windows, para que o Knex entenda arquivos `.ts` corretamente via terminal, o script no `package.json` foi configurado da seguinte forma:
`"knex": "node --import tsx ./node_modules/knex/bin/cli.js"`

> **Nota para usuários de Mac/Linux:** Caso você clone este repositório em um sistema Unix, o caminho do binário do Knex no script pode precisar de ajuste para `"knex": "knex"` (após instalação global) ou o uso direto via `npx`.

---

## 🧠 Conceitos e Ferramentas Aplicadas

### 1. Query Builder (Knex)
Substituímos o SQL puro (strings) por métodos JavaScript. 
* **Exemplo no código:** `knex("courses").select()` em vez de `"SELECT * FROM courses"`.
Isso evita *SQL Injection* e facilita a manutenção.

### 2. Migrations (Controle de Versão do Banco)
As tabelas não são criadas manualmente. Usamos Migrations para descrever as alterações:
* **`up`**: Cria tabelas ou colunas (`createTable`, `alterTable`).
* **`down`**: Desfaz as alterações (`dropTable`, `dropColumn`).

### 3. Seeds (Dados Iniciais)
Arquivos para popular o banco automaticamente. Com um comando, o banco é preenchido com cursos e módulos de teste, facilitando o desenvolvimento.

### 4. Integridade com SQLite
Configuramos o `pool` no `knexfile.ts` para ativar as **Foreign Keys** (`PRAGMA foreign_keys = ON`), garantindo que não existam módulos órfãos sem um curso válido.

---

## ⚙️ Métodos HTTP e Funções Knex Utilizadas

* **POST (`.insert()`):** Criação de cursos e módulos.
* **GET (`.select()`, `.orderBy()`):** Listagem de dados com ordenação.
* **PUT (`.update()` + `.where()`):** Edição de registros específicos.
* **DELETE (`.delete()` + `.where()`):** Remoção de registros.
* **JOIN (`.join()`):** Consulta complexa que une as tabelas `courses` e `course_modules` para retornar os dados relacionados em uma única rota (`/courses/:id/modules`).

---

## 🚀 Como rodar o projeto

**1. Instale as dependências:**
```bash
npm install
```
**2. Prepare o Banco de Dados (Migrations):**
No Windows, execute o comando abaixo para criar as tabelas:

```bash
npm run knex -- migrate:latest
```
**3. Popule o Banco (Seeds):**
Insira os dados iniciais de teste:

```bash
npm run knex -- seed:run
```
**4. Inicie o Servidor:**
```bash
npm run dev
```

A API estará disponível em http://localhost:3333.

📝 Projeto desenvolvido durante estudos de Query Builders e Banco de Dados Relacional no curso Full stack da Rocketseat
