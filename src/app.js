const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const YAML = require("yaml");
const fs = require("fs");
const routes = require("./routes/");

const fileSwagger = fs.readFileSync("./src/docs/openapi.yaml", "utf8");
const swaggerDoc = YAML.parse(fileSwagger);

app.use(express.json());

app.use("/docs-api", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.use("/api", routes);

module.exports = app;
