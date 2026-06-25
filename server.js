const { createServer } = require("node:http");
const { getConfig, loadEnvFile } = require("./config/env");
const { handleApiRequest } = require("./routes/api");
const { serveFile } = require("./services/staticFiles");

async function startServer() {
  await loadEnvFile(__dirname);
  const config = getConfig();

  const server = createServer(async function (request, response) {
    const handled = await handleApiRequest(request, response, config);

    if (handled) {
      return;
    }

    serveFile(request, response, __dirname);
  });

  server.listen(config.port, function () {
    console.log("Luna server actif : http://localhost:" + config.port);
    console.log("Recherche web : " + (config.enableWebSearch ? "active" : "desactivee"));
  });
}

startServer();
