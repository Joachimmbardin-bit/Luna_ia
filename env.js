const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

async function loadEnvFile(rootDir) {
  try {
    const content = await readFile(join(rootDir, ".env"), "utf8");

    content.split(/\r?\n/).forEach(function (line) {
      const cleanLine = line.trim();

      if (cleanLine === "" || cleanLine.startsWith("#")) {
        return;
      }

      const separatorIndex = cleanLine.indexOf("=");

      if (separatorIndex === -1) {
        return;
      }

      const key = cleanLine.slice(0, separatorIndex).trim();
      const value = cleanLine.slice(separatorIndex + 1).trim();

      if (!process.env[key]) {
        process.env[key] = value;
      }
    });
  } catch (error) {
    // Le fichier .env reste optionnel pour permettre le diagnostic local.
  }
}

function getConfig() {
  return {
    port: Number(process.env.PORT || 8787),
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    apiKey: process.env.OPENAI_API_KEY || "",
    enableWebSearch: process.env.OPENAI_ENABLE_WEB_SEARCH !== "false"
  };
}

module.exports = {
  getConfig,
  loadEnvFile
};
