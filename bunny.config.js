
// https://github.com/bunnykit/orm/blob/main/docs/configuration.md
export default {
  connection: { url: "sqlite://app.db" },
  migrationsPath: "./database/migrations",
  seedersPath: "./database/seeders",
  modelsPath: "./database/models",
  log: { file: "./logs" }
};