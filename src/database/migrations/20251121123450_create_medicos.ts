import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('medicos', table => {
    table.increments('id').primary();
    table.string('nome').notNullable();
    table.string('especialidade').notNullable();
    table.string('telefone').notNullable();
    table.string('email').notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('medicos');
}
