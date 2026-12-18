module.exports = {
  development: {
    client: "pg",

    connection: {
      host: "127.0.0.1",
      port: 5433,
      user: "postgres",
      password: "YOUR_NEW_PASSWORD",
      database: "blood_donor_db"
    },

    migrations: {
      directory: "./migrations"
    }
  }
};