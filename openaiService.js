function buildInput(payload) {
  const messages = [];

  messages.push({
    role: "system",
    content: payload.system || "Tu es Luna, une IA claire, calme, utile et bienveillante."
  });

  if (payload.memory) {
    messages.push({
      role: "system",
      content: "Mémoire locale utilisateur : " + JSON.stringify(payload.memory)
    });
  }

  if (payload.webContext) {
    messages.push({
      role: "system",
      content: "Contexte web disponible : " + JSON.stringify(payload.webContext)
    });
  }

  (payload.conversation || []).forEach(function (message) {
    if (message.type !== "text") {
      return;
    }

    messages.push({
      role: message.sender === "user" ? "user" : "assistant",
      content: message.content
    });
  });

  messages.push({
    role: "user",
    content: payload.message || ""
  });

  return messages;
}

function getTemperature(payload) {
  if (payload.settings?.creativity === "high") {
    return 0.9;
  }

  if (payload.settings?.creativity === "low") {
    return 0.2;
  }

  return 0.5;
}

function shouldUseWebSearch(payload) {
  if (payload.settings?.web === true) {
    return true;
  }

  const message = String(payload.message || "").toLowerCase();
  const recentKeywords = [
    "aujourd'hui",
    "actualité",
    "actuel",
    "maintenant",
    "récent",
    "dernière",
    "dernier",
    "prix",
    "météo",
    "news",
    "2026"
  ];

  return recentKeywords.some(function (keyword) {
    return message.includes(keyword);
  });
}

function extractText(data) {
  if (typeof data.output_text === "string") {
    return data.output_text;
  }

  const output = data.output || [];
  const texts = [];

  output.forEach(function (item) {
    (item.content || []).forEach(function (content) {
      if (content.text) {
        texts.push(content.text);
      }
    });
  });

  return texts.join("\n").trim();
}

function extractSources(data) {
  const sources = [];
  const seen = new Set();

  (data.output || []).forEach(function (item) {
    (item.content || []).forEach(function (content) {
      (content.annotations || []).forEach(function (annotation) {
        const url = annotation.url || annotation.uri;

        if (!url || seen.has(url)) {
          return;
        }

        seen.add(url);
        sources.push({
          title: annotation.title || "Source web",
          url: url,
          date: new Date().toLocaleDateString("fr-FR"),
          reliability: "Source consultée par Luna"
        });
      });
    });
  });

  return sources;
}

async function callResponsesAPI(config, payload, options = {}) {
  if (!config.apiKey) {
    const error = new Error("Clé API manquante. Ajoute OPENAI_API_KEY dans le fichier .env.");
    error.status = 400;
    throw error;
  }

  const body = {
    model: config.model,
    input: buildInput(payload),
    temperature: getTemperature(payload)
  };

  if (options.webSearch === true && config.enableWebSearch === true) {
    body.tools = [{ type: "web_search_preview" }];
  }

  const apiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + config.apiKey
    },
    body: JSON.stringify(body)
  });

  const data = await apiResponse.json();

  if (!apiResponse.ok) {
    const error = new Error(data.error?.message || "Erreur API IA.");
    error.status = apiResponse.status;
    throw error;
  }

  return {
    message: extractText(data) || "Je n'ai pas reçu de texte exploitable.",
    sources: extractSources(data),
    usedWeb: options.webSearch === true
  };
}

async function chatWithAI(config, payload) {
  return callResponsesAPI(config, payload, {
    webSearch: shouldUseWebSearch(payload)
  });
}

async function searchWeb(config, query) {
  const payload = {
    system: "Tu es Luna. Fais une recherche web, résume clairement et cite les sources utiles.",
    message: query,
    settings: {
      creativity: "low",
      web: true
    },
    conversation: []
  };

  return callResponsesAPI(config, payload, {
    webSearch: true
  });
}

module.exports = {
  chatWithAI,
  searchWeb
};
