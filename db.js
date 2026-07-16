const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "notes_api",
    password: "29107826572",
    port: 5432,
});

module.exports = pool;