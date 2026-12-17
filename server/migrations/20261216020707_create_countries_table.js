/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("countries", (table) => {
    // 国を識別する番号（自動採番）
    table.increments("id").primary();
    // 国名（例：日本、アメリカ）
    table.string("name").notNullable();
    // 国コード（例：jp、us）
    table.string("code", 2).notNullable().unique();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  // Migrationを取り消すときにテーブルを削除
  return knex.schema.dropTable("countries");
};
