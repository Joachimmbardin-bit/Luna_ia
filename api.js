const { readRequestBody, sendJson } = require("../services/http");
const { chatWithAI, searchWeb } = require("../services/openaiService");

async function handleChat(request, response, config) {
  try {
    const body = await readRequestBody(request);
    const payload = JSON.parse(body || "{}");
    const result = await chatWithAI(config, payload);
    sendJson(response, 200, result);
  } catch (error) {
    sendJson(response, error.status || 500, {
      error: "Erreur Luna IA : " + error.message
    });
  }
}

async function handleSearch(request, response, config) {
  try {
    const body = await readRequestBody(request);
    const payload = JSON.parse(body || "{}");
    const query = String(payload.query || "").trim();

    if (query === "") {
      sendJson(response, 400, {
        error: "Recherche vide."
      });
      return;
    }

    const result = await searchWeb(config, query);
    sendJson(response, 200, result);
  } catch (error) {
    sendJson(response, error.status || 500, {
      error: "Recherche impossible : " + error.message
    });
  }
}

function handleStatus(response, config) {
  sendJson(response, 200, {
    ok: true,
    model: config.model,
    hasApiKey: config.apiKey !== "",
    webSearchEnabled: config.enableWebSearch === true
  });
}

async function handleApiRequest(request, response, config) {
  if (request.method === "OPTIONS") {
    sendJson(response, 200, { ok: true });
    return true;
  }

  if (request.url === "/api/status") {
    handleStatus(response, config);
    return true;
  }

  if (request.url === "/api/chat" && request.method === "POST") {
    await handleChat(request, response, config);
    return true;
  }

  if (request.url === "/api/search" && request.method === "POST") {
    await handleSearch(request, response, config);
    return true;
  }

  return false;
}

module.exports = {
  handleApiRequest
};
