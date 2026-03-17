import type { Knex } from "knex";

/**
 *
 * @param knex
 * funcao UP é responsavel por enviar a alteração ou criação da tabela para o banco de dados
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("courses", (table) => {
    table.increments("id").primary();
    table.text("name").notNullable();
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });
}

/**
 *
 * @param knex
 * funcao DOWN é para desfazer as alteraçoes
 */
export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("courses");
}
