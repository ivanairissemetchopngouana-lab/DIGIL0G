
exports.up = function (knex) {
    return knex.schema.createTable("donors", function (table) {

        table.increments("id").primary();

        table.string("name").notNullable();

        table.string("town").notNullable();

        table.string("blood_group").notNullable();

        table.timestamps(true, true);

    });
};

exports.down = function (knex) {
    return knex.schema.dropTable("donors");
};
