import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('consultas', table => {
    table.increments('id').primary();
    table.integer('medicoId').unsigned().references('id').inTable('medicos').onDelete('CASCADE');
    table.integer('pacienteId').unsigned().references('id').inTable('pacientes').onDelete('CASCADE');
    table.dateTime('dataHora').notNullable();
    table.string('status').notNullable();
    table.text('observacoes');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('consultas');
}
