// Luna AI V1.1 - système complet local, prêt pour une future IA/API.
const STORAGE_KEY = "lunaAppStateV11";

function getDefaultApiEndpoint() {
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    return window.location.origin + "/api/chat";
  }

  return "http://localhost:8787/api/chat";
}

function normalizeApiEndpoint(value) {
  const endpoint = String(value || "").trim();

  if (endpoint === "") {
    return getDefaultApiEndpoint();
  }

  try {
    const url = new URL(endpoint, window.location.href);
    url.hash = "";
    url.search = "";
    return url.toString();
  } catch (error) {
    return getDefaultApiEndpoint();
  }
}

function getFallbackApiEndpoints(endpoint) {
  const endpoints = [normalizeApiEndpoint(endpoint)];

  try {
    const url = new URL(endpoints[0]);

    if (url.hostname === "localhost") {
      url.hostname = "127.0.0.1";
      endpoints.push(url.toString());
    } else if (url.hostname === "127.0.0.1") {
      url.hostname = "localhost";
      endpoints.push(url.toString());
    }
  } catch (error) {
    // normalizeApiEndpoint already returned a usable default.
  }

  return [...new Set(endpoints)];
}

async function fetchFirstAvailable(endpoints, options, timeoutMs) {
  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      return {
        endpoint: endpoint,
        response: await fetchWithTimeout(endpoint, options, timeoutMs)
      };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Serveur local introuvable.");
}

const screens = {
  auth: document.querySelector("#authScreen"),
  dashboard: document.querySelector("#dashboardScreen"),
  chat: document.querySelector("#chatScreen"),
  history: document.querySelector("#historyScreen"),
  projects: document.querySelector("#projectsScreen"),
  notes: document.querySelector("#notesScreen"),
  tasks: document.querySelector("#tasksScreen"),
  stats: document.querySelector("#statsScreen"),
  settings: document.querySelector("#settingsScreen"),
  memory: document.querySelector("#memoryScreen"),
  profile: document.querySelector("#profileScreen")
};

const navButtons = document.querySelectorAll(".bottomNav button");
const lunaLogos = document.querySelectorAll(".lunaLogoTarget");

const messageInput = document.querySelector("#messageInput");
const sendButton = document.querySelector("#sendButton");
const messageList = document.querySelector("#messageList");
const newChatButton = document.querySelector("#newChatButton");
const focusModeButton = document.querySelector("#focusModeButton");
const focusExitButton = document.querySelector("#focusExitButton");

const microButton = document.querySelector("#microButton");
const imageButton = document.querySelector("#imageButton");
const plusButton = document.querySelector("#plusButton");

const webSearchPanel = document.querySelector("#webSearchPanel");
const webStatus = document.querySelector("#webStatus");
const webSearchInput = document.querySelector("#webSearchInput");
const webSearchButton = document.querySelector("#webSearchButton");
const webResults = document.querySelector("#webResults");

const imagePanel = document.querySelector("#imagePanel");
const imageInput = document.querySelector("#imageInput");
const imagePreview = document.querySelector("#imagePreview");
const imageAnswer = document.querySelector("#imageAnswer");
const voicePanel = document.querySelector("#voicePanel");
const voiceStatus = document.querySelector("#voiceStatus");
const startVoiceButton = document.querySelector("#startVoiceButton");
const voiceTranscript = document.querySelector("#voiceTranscript");
const imageGenerationPanel = document.querySelector("#imageGenerationPanel");
const imagePromptInput = document.querySelector("#imagePromptInput");
const generateImageButton = document.querySelector("#generateImageButton");
const generatedGallery = document.querySelector("#generatedGallery");
const toolsPanel = document.querySelector("#toolsPanel");
const toolButtons = document.querySelectorAll(".toolCardButton");
const toolShortcuts = document.querySelectorAll(".toolShortcut");
const toolDetailCard = document.querySelector("#toolDetailCard");

const historyList = document.querySelector("#historyList");
const historySearchInput = document.querySelector("#historySearchInput");
const sortHistoryButton = document.querySelector("#sortHistoryButton");
const historyFilterSelect = document.querySelector("#historyFilterSelect");
const historyTagInput = document.querySelector("#historyTagInput");
const exportAllButton = document.querySelector("#exportAllButton");
const importButton = document.querySelector("#importButton");
const importFileInput = document.querySelector("#importFileInput");

const lightModeButton = document.querySelector("#lightModeButton");
const darkModeButton = document.querySelector("#darkModeButton");
const autoModeButton = document.querySelector("#autoModeButton");
const toggleButtons = document.querySelectorAll(".toggle");
const textSizeSelect = document.querySelector("#textSizeSelect");
const languageSelect = document.querySelector("#languageSelect");
const resetLunaButton = document.querySelector("#resetLunaButton");
const premiumThemeButtons = document.querySelectorAll(".premiumThemeButton");
const privacyModeButton = document.querySelector("#privacyModeButton");
const clearCurrentChatButton = document.querySelector("#clearCurrentChatButton");
const loginTabButton = document.querySelector("#loginTabButton");
const signupTabButton = document.querySelector("#signupTabButton");
const authNameInput = document.querySelector("#authNameInput");
const authEmailInput = document.querySelector("#authEmailInput");
const authSubmitButton = document.querySelector("#authSubmitButton");
const responseLengthSelect = document.querySelector("#responseLengthSelect");
const creativitySelect = document.querySelector("#creativitySelect");
const apiEndpointInput = document.querySelector("#apiEndpointInput");
const aiConnectionStatus = document.querySelector("#aiConnectionStatus");
const testAIConnectionButton = document.querySelector("#testAIConnectionButton");
const userFirstNameInput = document.querySelector("#userFirstNameInput");
const userPreferenceInput = document.querySelector("#userPreferenceInput");
const saveMemoryButton = document.querySelector("#saveMemoryButton");

const profileMessageCount = document.querySelector("#profileMessageCount");
const profileConversationCount = document.querySelector("#profileConversationCount");
const profileUsageTime = document.querySelector("#profileUsageTime");
const dashboardConversationCount = document.querySelector("#dashboardConversationCount");
const dashboardMessageCount = document.querySelector("#dashboardMessageCount");
const dashboardFavoriteCount = document.querySelector("#dashboardFavoriteCount");
const dashboardRecentList = document.querySelector("#dashboardRecentList");
const dashboardProjectList = document.querySelector("#dashboardProjectList");
const dashboardNoteList = document.querySelector("#dashboardNoteList");
const dashboardTaskList = document.querySelector("#dashboardTaskList");
const dashboardNewChatButton = document.querySelector("#dashboardNewChatButton");
const dashboardVoiceButton = document.querySelector("#dashboardVoiceButton");
const dashboardImageButton = document.querySelector("#dashboardImageButton");
const dashboardFocusButton = document.querySelector("#dashboardFocusButton");
const quickNoteInput = document.querySelector("#quickNoteInput");
const quickTaskInput = document.querySelector("#quickTaskInput");
const addQuickTaskButton = document.querySelector("#addQuickTaskButton");
const quickTaskList = document.querySelector("#quickTaskList");
const memoryNameText = document.querySelector("#memoryNameText");
const memoryPreferenceText = document.querySelector("#memoryPreferenceText");
const memoryInterventionText = document.querySelector("#memoryInterventionText");
const projectMemoryInput = document.querySelector("#projectMemoryInput");
const addProjectMemoryButton = document.querySelector("#addProjectMemoryButton");
const projectMemoryList = document.querySelector("#projectMemoryList");
const smartMemoryList = document.querySelector("#smartMemoryList");
const memorySearchInput = document.querySelector("#memorySearchInput");
const memoryCategoryFilter = document.querySelector("#memoryCategoryFilter");
const favoriteMemoryList = document.querySelector("#favoriteMemoryList");
const profileAvatar = document.querySelector("#profileAvatar");
const profileNameTitle = document.querySelector("#profileNameTitle");
const profilePseudoInput = document.querySelector("#profilePseudoInput");
const profileAvatarInput = document.querySelector("#profileAvatarInput");
const profileColorInput = document.querySelector("#profileColorInput");
const profileStyleSelect = document.querySelector("#profileStyleSelect");
const saveProfileButton = document.querySelector("#saveProfileButton");

const globalSearchInput = document.querySelector("#globalSearchInput");
const globalSearchResults = document.querySelector("#globalSearchResults");
const projectInput = document.querySelector("#projectInput");
const projectDurationTypeInput = document.querySelector("#projectDurationTypeInput");
const projectDurationInput = document.querySelector("#projectDurationInput");
const projectInterventionInput = document.querySelector("#projectInterventionInput");
const addProjectButton = document.querySelector("#addProjectButton");
const projectList = document.querySelector("#projectList");
const activeConversationProjectSelect = document.querySelector("#activeConversationProjectSelect");
const projectAssistantSelect = document.querySelector("#projectAssistantSelect");
const summarizeProjectButton = document.querySelector("#summarizeProjectButton");
const actionsProjectButton = document.querySelector("#actionsProjectButton");
const organizeProjectButton = document.querySelector("#organizeProjectButton");
const projectAssistantOutput = document.querySelector("#projectAssistantOutput");
const noteTitleInput = document.querySelector("#noteTitleInput");
const noteProjectSelect = document.querySelector("#noteProjectSelect");
const noteContentInput = document.querySelector("#noteContentInput");
const addNoteButton = document.querySelector("#addNoteButton");
const noteList = document.querySelector("#noteList");
const taskTitleInput = document.querySelector("#taskTitleInput");
const taskProjectSelect = document.querySelector("#taskProjectSelect");
const taskStatusInput = document.querySelector("#taskStatusInput");
const taskPriorityInput = document.querySelector("#taskPriorityInput");
const addTaskButton = document.querySelector("#addTaskButton");
const taskFilterButtons = document.querySelectorAll("[data-task-filter]");
const taskList = document.querySelector("#taskList");
const statsConversationCount = document.querySelector("#statsConversationCount");
const statsProjectCount = document.querySelector("#statsProjectCount");
const statsNoteCount = document.querySelector("#statsNoteCount");
const statsTaskCount = document.querySelector("#statsTaskCount");
const statsDoneTaskCount = document.querySelector("#statsDoneTaskCount");
const statsHighTaskCount = document.querySelector("#statsHighTaskCount");
const interventionLevelSelect = document.querySelector("#interventionLevelSelect");
const profileGoalInput = document.querySelector("#profileGoalInput");
const workRhythmSelect = document.querySelector("#workRhythmSelect");
const helpStyleSelect = document.querySelector("#helpStyleSelect");
const mainDifficultySelect = document.querySelector("#mainDifficultySelect");
const paceSelect = document.querySelector("#paceSelect");
const saveQuestionnaireButton = document.querySelector("#saveQuestionnaireButton");
const skipQuestionnaireButton = document.querySelector("#skipQuestionnaireButton");
const profileGoalText = document.querySelector("#profileGoalText");
const profileHelpStyleText = document.querySelector("#profileHelpStyleText");
const profileReviewText = document.querySelector("#profileReviewText");
const reviewProfileButton = document.querySelector("#reviewProfileButton");

let appState = {
  activeConversationId: null,
  conversations: [],
  settings: {
    theme: "dark",
    memory: true,
    web: false,
    animations: true,
    responseLength: "normal",
    creativity: "medium",
    realAI: true,
    aiPreferenceSaved: false,
    apiEndpoint: getDefaultApiEndpoint(),
    reduceMotion: false,
    privacy: true,
    privacyMode: false,
    hideHistory: false,
    focusMode: false,
    lunaTheme: "classic",
    textSize: "normal",
    language: "fr",
    interventionLevel: "medium"
  },
  account: {
    mode: "login",
    name: "Joachim",
    email: "",
    connected: false,
    avatar: "☾✦☽",
    color: "#afc6ff",
    style: "simple"
  },
  memory: {
    firstName: "Joachim",
    preference: "Réponses claires et simples",
    importantConversations: [],
    projects: [],
    smartFacts: [],
    sensitiveFacts: [],
    memories: [],
    blockedTopics: [],
    personalization: {
      onboardingCompleted: false,
      skippedQuestionnaire: false,
      goal: "",
      workRhythm: "variable",
      helpStyle: "step",
      mainDifficulty: "focus",
      pace: "normal",
      profileVersion: 1,
      lastProfileReviewAt: null
    }
  },
  stats: {
    messages: 0,
    startedAt: Date.now()
  },
  widgets: {
    note: "",
    tasks: []
  },
  projects: [],
  notes: [],
  tasks: []
};

let sortNewestFirst = true;
let activeTaskFilter = "all";

const lunaSystemPrompt = `
Tu es Luna, une IA claire, calme, utile, moderne et bienveillante.
Tu aides à créer, organiser, expliquer et coder.
Tu réponds simplement, sans être froide, avec un style premium et naturel.
Tu accompagnes les projets sans imposer tes decisions : tu proposes, tu organises et tu respectes toujours l'autonomie de l'utilisateur.
`;

function createId() {
  return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
}

function migrateLegacyMemories(memory) {
  const legacy = [];

  (memory?.smartFacts || []).forEach(function (fact) {
    legacy.push(createMemoryObject({
      title: fact.text || "Souvenir important",
      content: fact.text || "",
      category: "goal",
      sensitivity: "normal",
      retention: "long",
      projectId: fact.projectId || "",
      conversationId: fact.conversationId || "",
      createdAt: fact.createdAt || Date.now()
    }));
  });

  (memory?.sensitiveFacts || []).forEach(function (fact) {
    legacy.push(createMemoryObject({
      title: fact.text || "Souvenir sensible",
      content: fact.text || "",
      category: "personal",
      sensitivity: "sensitive",
      retention: "long",
      projectId: fact.projectId || "",
      conversationId: fact.conversationId || "",
      createdAt: fact.createdAt || Date.now()
    }));
  });

  return legacy;
}

function createMemoryObject(options) {
  const createdAt = options.createdAt || Date.now();

  return {
    id: options.id || createId(),
    title: options.title || "Souvenir Luna",
    content: options.content || "",
    category: options.category || "personal",
    sensitivity: options.sensitivity || "normal",
    retention: options.retention || "long",
    projectId: options.projectId || "",
    conversationId: options.conversationId || "",
    createdAt: createdAt,
    updatedAt: options.updatedAt || createdAt
  };
}

function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    showError("Erreur de sauvegarde.");
  }
}

function loadAppState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (savedState !== null) {
      const parsedState = JSON.parse(savedState);
      appState = {
        ...appState,
        ...parsedState,
        settings: {
          ...appState.settings,
          ...(parsedState.settings || {})
        },
        memory: {
          ...appState.memory,
          ...(parsedState.memory || {}),
          projects: parsedState.memory?.projects || [],
          smartFacts: parsedState.memory?.smartFacts || [],
          sensitiveFacts: parsedState.memory?.sensitiveFacts || [],
          memories: parsedState.memory?.memories?.length > 0
            ? parsedState.memory.memories
            : migrateLegacyMemories(parsedState.memory),
          blockedTopics: parsedState.memory?.blockedTopics || [],
          personalization: {
            ...appState.memory.personalization,
            ...(parsedState.memory?.personalization || {})
          }
        },
        account: {
          ...appState.account,
          ...(parsedState.account || {})
        },
        stats: {
          ...appState.stats,
          ...(parsedState.stats || {})
        },
        widgets: {
          ...appState.widgets,
          ...(parsedState.widgets || {}),
          tasks: parsedState.widgets?.tasks || []
        },
        projects: parsedState.projects || [],
        notes: parsedState.notes || [],
        tasks: parsedState.tasks || []
      };
      appState.settings.apiEndpoint = normalizeApiEndpoint(appState.settings.apiEndpoint);

      if (parsedState.settings?.aiPreferenceSaved !== true) {
        appState.settings.realAI = true;
      }
    }
  } catch (error) {
    showError("Erreur de chargement.");
  }
}

function showError(message) {
  addMessage(message, "luna", { isError: true });
  showToast(message);
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");

  if (oldToast) {
    oldToast.remove();
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.querySelector(".phone").appendChild(toast);

  setTimeout(function () {
    toast.remove();
  }, 2200);
}

function setupServerModeBanner() {
  const oldBanner = document.querySelector(".serverModeBanner");

  if (oldBanner) {
    oldBanner.remove();
  }

  if (window.location.protocol !== "file:") {
    return;
  }

  const banner = document.createElement("div");
  banner.className = "serverModeBanner visible";
  banner.innerHTML = `
    <span>Mode fichier détecté. Pour que l'IA fonctionne dans Safari, lance le serveur puis ouvre Luna en local.</span>
    <a href="http://localhost:8787/luna.html">Ouvrir correctement</a>
  `;
  document.querySelector(".phone").appendChild(banner);
}

function getActiveConversation() {
  return appState.conversations.find(function (conversation) {
    return conversation.id === appState.activeConversationId;
  });
}

function createConversation(firstMessage) {
  const title = firstMessage ? createHistoryTitle(firstMessage) : "Nouvelle conversation";
  const conversation = {
    id: createId(),
    title: title,
    folder: "Général",
    tags: [],
    favorite: false,
    archived: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: []
  };

  appState.conversations.unshift(conversation);
  appState.activeConversationId = conversation.id;
  saveAppState();
  renderHistory();
  renderStats();
  return conversation;
}

function ensureConversation() {
  let conversation = getActiveConversation();

  if (!conversation) {
    conversation = createConversation();
  }

  return conversation;
}

function createHistoryTitle(text) {
  const cleanText = text.trim();
  return cleanText.length > 34 ? cleanText.slice(0, 34) + "..." : cleanText;
}

function getProjectName(projectId) {
  const project = appState.projects.find(function (item) {
    return item.id === projectId;
  });

  return project ? project.name : "Sans projet";
}

function getInterventionLabel(level) {
  const labels = {
    strong: "Intervention forte",
    medium: "Intervention moyenne",
    light: "Intervention légère",
    none: "Aucune intervention"
  };

  return labels[level] || labels.medium;
}

function getHelpStyleLabel(style) {
  const labels = {
    step: "Étape par étape",
    direct: "Direct",
    creative: "Créatif",
    coach: "Coach motivant"
  };

  return labels[style] || labels.step;
}

function getPaceLabel(pace) {
  const labels = {
    slow: "calme",
    normal: "normal",
    fast: "rapide"
  };

  return labels[pace] || labels.normal;
}

function renderProjectSelects() {
  const selects = [noteProjectSelect, taskProjectSelect, projectAssistantSelect, activeConversationProjectSelect];

  selects.forEach(function (select) {
    if (!select) {
      return;
    }

    const previousValue = select.value;
    select.innerHTML = '<option value="">Sans projet</option>';

    appState.projects.forEach(function (project) {
      if (project.archived === true) {
        return;
      }

      const option = document.createElement("option");
      option.value = project.id;
      option.textContent = project.name;
      select.appendChild(option);
    });

    select.value = previousValue;
  });
}

function syncActiveConversationProjectSelect() {
  if (!activeConversationProjectSelect) {
    return;
  }

  const conversation = getActiveConversation();
  renderProjectSelects();
  activeConversationProjectSelect.value = conversation?.projectId || "";
}

function addMessage(text, sender, options = {}) {
  const message = document.createElement("div");
  message.className = "message";
  message.classList.add(sender === "user" ? "userMessage" : "lunaMessage");

  if (options.isError === true) {
    message.classList.add("errorMessage");
  }

  message.textContent = text;
  messageList.appendChild(message);
  messageList.scrollTop = messageList.scrollHeight;
  return message;
}

function addImageMessage(imageUrl, fileName) {
  const message = document.createElement("div");
  message.className = "message userMessage imageMessage";
  message.innerHTML = `
    <img src="${imageUrl}" alt="${fileName}">
    <span>${fileName}</span>
  `;
  messageList.appendChild(message);
  messageList.scrollTop = messageList.scrollHeight;
}

function saveMessageToConversation(conversation, message) {
  conversation.messages.push(message);
  conversation.updatedAt = Date.now();

  if (conversation.title === "Nouvelle conversation" && message.type === "text" && message.sender === "user") {
    conversation.title = createHistoryTitle(message.content);
  }

  saveAppState();
  renderHistory();
  updateProfileStats();
  renderDashboard();
  renderMemory();
  renderStats();
}

function detectSensitiveInformation(text) {
  const lowerText = text.toLowerCase();
  const sensitiveWords = [
    "mot de passe",
    "password",
    "carte bancaire",
    "iban",
    "adresse",
    "telephone",
    "téléphone",
    "mail",
    "email",
    "sante",
    "santé"
  ];

  return sensitiveWords.some(function (word) {
    return lowerText.includes(word);
  });
}

function getMemoryCategory(text) {
  const lowerText = text.toLowerCase();

  if (lowerText.includes("projet")) {
    return "project";
  }

  if (lowerText.includes("objectif") || lowerText.includes("je veux") || lowerText.includes("je dois")) {
    return "goal";
  }

  if (lowerText.includes("préférence") || lowerText.includes("preference") || lowerText.includes("je préfère")) {
    return "preference";
  }

  if (lowerText.includes("habitude") || lowerText.includes("souvent") || lowerText.includes("tous les")) {
    return "habit";
  }

  if (lowerText.includes("contrainte") || lowerText.includes("je ne peux pas") || lowerText.includes("obligé")) {
    return "constraint";
  }

  if (lowerText.includes("décision") || lowerText.includes("decision") || lowerText.includes("on garde")) {
    return "decision";
  }

  return "personal";
}

function getMemoryRetention(category) {
  if (category === "project") {
    return "project";
  }

  if (category === "preference" || category === "habit") {
    return "long";
  }

  return "temporary";
}

function getMemoryCategoryLabel(category) {
  const labels = {
    project: "Projet",
    goal: "Objectif",
    preference: "Préférence",
    habit: "Habitude",
    constraint: "Contrainte",
    decision: "Décision",
    personal: "Personnel"
  };

  return labels[category] || labels.personal;
}

function getMemoryRetentionLabel(retention) {
  const labels = {
    temporary: "Temporaire",
    long: "Long terme",
    project: "Projet",
    confirm: "À confirmer"
  };

  return labels[retention] || labels.long;
}

function extractImportantMemory(text, conversation) {
  const lowerText = text.toLowerCase();
  const memoryTriggers = [
    "mon projet",
    "objectif",
    "je veux",
    "je dois",
    "important",
    "préférence",
    "preference",
    "habitude",
    "contrainte",
    "décision",
    "decision",
    "souviens-toi",
    "retiens"
  ];

  if (memoryTriggers.some(function (trigger) {
    return lowerText.includes(trigger);
  }) !== true) {
    return null;
  }

  const category = getMemoryCategory(text);

  return createMemoryObject({
    title: createHistoryTitle(text),
    content: text,
    category: category,
    sensitivity: detectSensitiveInformation(text) ? "sensitive" : "normal",
    retention: getMemoryRetention(category),
    conversationId: conversation.id,
    projectId: conversation.projectId || ""
  });
}

function learnFromUserMessage(text, conversation) {
  if (appState.settings.memory !== true) {
    return;
  }

  if (appState.memory.blockedTopics.some(function (topic) {
    return text.toLowerCase().includes(topic.toLowerCase());
  })) {
    return;
  }

  const fact = extractImportantMemory(text, conversation);

  if (!fact) {
    return;
  }

  if (detectSensitiveInformation(text)) {
    const firstConfirm = confirm("Luna a détecté une information sensible. Veux-tu proposer ce souvenir à la mémoire ?");

    if (firstConfirm !== true) {
      return;
    }

    const secondConfirm = confirm("Validation finale : enregistrer ce souvenir sensible dans la mémoire locale ?");

    if (secondConfirm !== true) {
      return;
    }

    appState.memory.memories.push({
      ...fact,
      sensitivity: "sensitive"
    });
    showToast("Souvenir sensible enregistré");
  } else {
    const alreadySaved = appState.memory.memories.some(function (item) {
      return item.title === fact.title || item.content === fact.content;
    });

    if (alreadySaved !== true) {
      appState.memory.memories.push(fact);
      showToast("Souvenir important ajouté");
    }
  }

  saveAppState();
  renderMemory();
}

function renderConversation(conversation) {
  messageList.innerHTML = "";
  syncActiveConversationProjectSelect();

  if (!conversation || conversation.messages.length === 0) {
    addMessage("Nouvelle discussion prête.", "luna");
    return;
  }

  conversation.messages.forEach(function (message) {
    if (message.type === "image") {
      addImageMessage(message.content, message.fileName);
    } else {
      addMessage(message.content, message.sender, { isError: message.isError });
    }
  });
}

function openConversation(conversationId) {
  const conversation = appState.conversations.find(function (item) {
    return item.id === conversationId;
  });

  if (!conversation) {
    showError("Conversation introuvable.");
    return;
  }

  appState.activeConversationId = conversation.id;
  saveAppState();
  renderConversation(conversation);
  showScreen("chat");
}

function startNewConversation() {
  const conversation = createConversation();
  renderConversation(conversation);
  showScreen("chat");
  showToast("Nouvelle conversation");
}

function buildAIPayload(userMessage) {
  const activeConversation = getActiveConversation();
  const recentMessages = activeConversation ? activeConversation.messages.slice(-8) : [];
  const personalization = appState.memory.personalization;
  const memoryContext = getMemoryContextForAI(activeConversation);
  const adaptiveSystemPrompt = `${lunaSystemPrompt}
Profil évolutif utilisateur :
- Objectif principal : ${personalization.goal || "non défini"}
- Style d'aide préféré : ${getHelpStyleLabel(personalization.helpStyle)}
- Rythme préféré : ${getPaceLabel(personalization.pace)}
- Difficulté principale : ${personalization.mainDifficulty}
- Niveau d'intervention : ${getInterventionLabel(appState.settings.interventionLevel)}
Tu adaptes ton accompagnement à ce profil sans jamais imposer tes décisions.`;

  return {
    system: adaptiveSystemPrompt,
    message: userMessage,
    memory: appState.settings.memory ? memoryContext : null,
    settings: {
      responseLength: appState.settings.responseLength,
      creativity: appState.settings.creativity,
      web: appState.settings.web,
      interventionLevel: appState.settings.interventionLevel
    },
    conversation: recentMessages
  };
}

function getMemoryContextForAI(conversation) {
  const projectId = conversation?.projectId || "";
  const relevantMemories = appState.memory.memories
    .filter(function (memory) {
      return memory.retention !== "confirm";
    })
    .filter(function (memory) {
      return memory.projectId === "" || memory.projectId === projectId;
    })
    .slice(-12)
    .map(function (memory) {
      return {
        title: memory.title,
        content: memory.content,
        category: memory.category,
        sensitivity: memory.sensitivity,
        project: getProjectName(memory.projectId),
        updatedAt: memory.updatedAt
      };
    });

  return {
    firstName: appState.memory.firstName,
    preference: appState.memory.preference,
    personalization: appState.memory.personalization,
    memories: relevantMemories
  };
}

function isMemoryTransparencyQuestion(text) {
  const lowerText = text.toLowerCase();
  return lowerText.includes("qu'est-ce que tu as retenu")
    || lowerText.includes("ce que tu as retenu")
    || lowerText.includes("qu'est ce que tu retiens")
    || lowerText.includes("que sais-tu de moi")
    || lowerText.includes("mémoire luna")
    || lowerText.includes("memoire luna");
}

function buildMemoryTransparencyAnswer() {
  if (appState.memory.memories.length === 0) {
    return "Pour l'instant, je n'ai retenu aucun souvenir long terme. L'historique garde les conversations, mais ma mémoire ne conserve que les informations importantes.";
  }

  const lines = appState.memory.memories.slice(-8).reverse().map(function (memory) {
    return `- ${memory.title} (${getMemoryCategoryLabel(memory.category)}, ${getMemoryRetentionLabel(memory.retention)}) : ${memory.content}`;
  });

  return "Voici ce que j'ai retenu dans ma mémoire long terme :\n" + lines.join("\n") + "\nTu peux modifier ou supprimer ces souvenirs dans l'écran Mémoire.";
}

async function sendMessageToAI(userMessage) {
  const payload = buildAIPayload(userMessage);

  if (isMemoryTransparencyQuestion(userMessage)) {
    return {
      message: buildMemoryTransparencyAnswer(),
      sources: [],
      usedWeb: false
    };
  }

  const endpoint = normalizeApiEndpoint(appState.settings.apiEndpoint);
  appState.settings.apiEndpoint = endpoint;

  if (appState.settings.realAI !== true) {
    return {
      message: getRealAIRequiredMessage(),
      sources: [],
      usedWeb: false
    };
  }

  try {
    if (appState.settings.web === true) {
      setLogoState("searching");
    }

    const result = await fetchFirstAvailable(getFallbackApiEndpoints(endpoint), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    }, 25000);
    const response = result.response;
    appState.settings.apiEndpoint = result.endpoint;

    if (!response.ok) {
      const errorData = await response.json().catch(function () {
        return {};
      });
      throw new Error(errorData.error || "Erreur API");
    }

    const data = await response.json();
    return {
      message: data.message || data.text || "Je n'ai pas reçu de réponse exploitable du serveur IA.",
      sources: Array.isArray(data.sources) ? data.sources : [],
      usedWeb: data.usedWeb === true
    };
  } catch (error) {
    if (error.name === "AbortError") {
      return {
        message: "Le serveur IA met trop de temps à répondre. Vérifie ta connexion ou relance le serveur Luna.",
        sources: [],
        usedWeb: false
      };
    }

    if (
      error.message.includes("Failed to fetch")
      || error.message.includes("NetworkError")
      || error.message.includes("Load failed")
    ) {
      return {
        message: "Je n’arrive pas à joindre le serveur IA. Lance node server.js puis ouvre Luna avec cette adresse : http://localhost:8787/luna.html",
        sources: [],
        usedWeb: false
      };
    }

    return {
      message: "Je n’arrive pas à joindre l’IA réelle pour le moment. Détail : " + error.message,
      sources: [],
      usedWeb: false
    };
  }
}

function renderWebSources(sources, summary) {
  if (!webResults) {
    return;
  }

  if (!Array.isArray(sources) || sources.length === 0) {
    webResults.innerHTML = summary
      ? `<article class="webResult"><strong>Résumé</strong><p>${summary}</p></article>`
      : '<p class="emptyState">Aucune source web reçue.</p>';
    return;
  }

  const sourceCards = sources.map(function (source) {
    return `
      <article class="webResult">
        <strong>${source.title || "Source web"}</strong>
        <p>${source.reliability || "Source utilisée par Luna"} • ${source.date || "Date non précisée"}</p>
        <a href="${source.url}" target="_blank" rel="noreferrer">${source.url}</a>
      </article>
    `;
  }).join("");

  webResults.innerHTML = `
    ${summary ? `<article class="webResult"><strong>Résumé</strong><p>${summary}</p></article>` : ""}
    ${sourceCards}
  `;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(function () {
    controller.abort();
  }, timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }
}

function getRealAIRequiredMessage() {
  return "Connexion IA réelle désactivée. Va dans Réglages, active Connexion IA réelle, puis teste le serveur Luna.";
}

function streamTextIntoMessage(element, text, onDone) {
  const words = text.split(" ");
  let index = 0;
  element.textContent = "";

  const interval = setInterval(function () {
    element.textContent += (index === 0 ? "" : " ") + words[index];
    index = index + 1;
    messageList.scrollTop = messageList.scrollHeight;

    if (index >= words.length) {
      clearInterval(interval);
      onDone();
    }
  }, 55);
}

function sendMessage() {
  const text = messageInput.value.trim();

  if (text === "") {
    return;
  }

  const conversation = ensureConversation();
  addMessage(text, "user");
  saveMessageToConversation(conversation, {
    id: createId(),
    sender: "user",
    type: "text",
    content: text,
    createdAt: Date.now()
  });
  learnFromUserMessage(text, conversation);

  appState.stats.messages = appState.stats.messages + 1;
  messageInput.value = "";
  setLogoState("thinking");
  const lunaMessage = addMessage("Luna réfléchit...", "luna");

  sendMessageToAI(text).then(function (replyData) {
    const reply = replyData.message;
    setLogoState("responding");

    streamTextIntoMessage(lunaMessage, reply, function () {
      if (replyData.usedWeb === true || replyData.sources.length > 0) {
        renderWebSources(replyData.sources, reply);
      }

      saveMessageToConversation(conversation, {
        id: createId(),
        sender: "luna",
        type: "text",
        content: reply,
        sources: replyData.sources,
        createdAt: Date.now()
      });

      setLogoState("normal");
    });
  });
}

function showScreen(screenName) {
  if (!screens[screenName]) {
    showError("Ecran introuvable.");
    return;
  }

  Object.values(screens).forEach(function (screen) {
    screen.classList.remove("activeScreen");
  });

  screens[screenName].classList.add("activeScreen");
  screens[screenName].scrollTop = 0;

  navButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.screen === screenName);
  });
}

function setLogoState(state) {
  if (appState.settings.animations === false) {
    return;
  }

  lunaLogos.forEach(function (logo) {
    logo.classList.remove("thinking", "responding", "interacting", "listening", "searching");

    if (state !== "normal") {
      logo.classList.add(state);
    }
  });
}

async function performWebSearch() {
  const query = webSearchInput.value.trim();

  if (appState.settings.web === false) {
    webResults.innerHTML = '<p class="emptyState">Active la recherche web dans Réglages.</p>';
    return;
  }

  if (query === "") {
    webResults.innerHTML = '<p class="emptyState">Écris une recherche.</p>';
    return;
  }

  setLogoState("searching");
  webResults.innerHTML = '<p class="emptyState">Recherche en cours...</p>';

  try {
    const searchUrl = getAIStatusUrl().replace("/api/status", "/api/search");
    const response = await fetchWithTimeout(searchUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query: query })
    }, 25000);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Recherche impossible.");
    }

    renderWebSources(data.sources || [], data.message);

    const conversation = ensureConversation();
    const chatReply = data.message || `Recherche web terminée pour "${query}".`;
    addMessage(chatReply, "luna");
    saveMessageToConversation(conversation, {
      id: createId(),
      sender: "luna",
      type: "text",
      content: chatReply,
      sources: data.sources || [],
      createdAt: Date.now()
    });
    setLogoState("responding");

    setTimeout(function () {
      setLogoState("normal");
    }, 700);
  } catch (error) {
    webResults.innerHTML = `<p class="emptyState">Recherche impossible : ${error.message}</p>`;
    addMessage("Je n’arrive pas à effectuer la recherche web pour le moment. Détail : " + error.message, "luna", { isError: true });
    setLogoState("normal");
  }
}

function updateWebPanel() {
  webStatus.textContent = appState.settings.web ? "Activée" : "Désactivée";

  if (appState.settings.web === false) {
    webResults.innerHTML = '<p class="emptyState">Active la recherche web dans Réglages.</p>';
  }
}

function openImagePicker() {
  imagePanel.classList.add("visible");
  imageInput.click();
}

function handleImageSelection() {
  const file = imageInput.files[0];

  if (!file) {
    return;
  }

  if (!file.type.startsWith("image/")) {
    showError("Image invalide.");
    return;
  }

  const conversation = ensureConversation();
  const reader = new FileReader();

  reader.onload = function () {
    const imageUrl = reader.result;
    imagePreview.innerHTML = `<img src="${imageUrl}" alt="${file.name}">`;
    imageAnswer.textContent = "Image prête. L’analyse visuelle sera connectée à Luna dans une future version.";
    addImageMessage(imageUrl, file.name);

    saveMessageToConversation(conversation, {
      id: createId(),
      sender: "user",
      type: "image",
      content: imageUrl,
      fileName: file.name,
      createdAt: Date.now()
    });

    const reply = "J'ai bien reçu l'image. L'analyse IA sera bientôt disponible.";
    addMessage(reply, "luna");
    saveMessageToConversation(conversation, {
      id: createId(),
      sender: "luna",
      type: "text",
      content: reply,
      createdAt: Date.now()
    });
    showToast("Image prête");
  };

  reader.onerror = function () {
    showError("Erreur de chargement de l’image.");
  };

  reader.readAsDataURL(file);
}

function renderHistory() {
  historyList.innerHTML = "";

  if (appState.settings.hideHistory === true) {
    historyList.innerHTML = '<p class="emptyState">Historique masque par le mode confidentialite.</p>';
    return;
  }

  const searchText = historySearchInput.value.toLowerCase();
  const tagText = historyTagInput.value.toLowerCase();
  const filter = historyFilterSelect.value;
  const visibleConversations = appState.conversations
    .filter(function (conversation) {
      const matchesSearch = conversation.title.toLowerCase().includes(searchText);
      const matchesTag = tagText === "" || conversation.tags.some(function (tag) {
        return tag.toLowerCase().includes(tagText);
      });
      const matchesFilter =
        filter === "all"
        || (filter === "favorite" && conversation.favorite)
        || (filter === "archived" && conversation.archived)
        || (filter === "active" && !conversation.archived);

      return matchesSearch && matchesTag && matchesFilter;
    })
    .sort(function (a, b) {
      return sortNewestFirst ? b.updatedAt - a.updatedAt : a.updatedAt - b.updatedAt;
    });

  if (visibleConversations.length === 0) {
    historyList.innerHTML = '<p class="emptyState">Aucune conversation</p>';
    return;
  }

  visibleConversations.forEach(function (conversation) {
    const card = document.createElement("article");
    card.className = "conversationCard";

    if (conversation.favorite === true) {
      card.classList.add("favorite");
    }

    if (conversation.archived === true) {
      card.classList.add("archived");
    }

    card.innerHTML = `
      <div class="conversationIcon">☾</div>
      <div class="conversationText">
        <strong>${conversation.favorite ? "★ " : ""}${conversation.title}</strong>
        <span>${conversation.archived ? "Archivée" : "Active"} • ${conversation.messages.length} messages</span>
      </div>
      <div class="conversationMeta">
        <span class="folderPill">${conversation.folder || "Général"}</span>
        ${(conversation.tags || []).map(function (tag) {
          return `<span class="tagPill">#${tag}</span>`;
        }).join("")}
      </div>
      <div class="conversationActions">
        <button data-action="open">Ouvrir</button>
        <button data-action="rename">Renommer</button>
        <button data-action="folder">Dossier</button>
        <button data-action="tag">Tag</button>
        <button data-action="export">Exporter</button>
        <button data-action="favorite">Favori</button>
        <button data-action="archive">${conversation.archived ? "Restaurer" : "Archiver"}</button>
        <button data-action="delete">Supprimer</button>
      </div>
    `;

    card.querySelector('[data-action="open"]').onclick = function () {
      openConversation(conversation.id);
    };

    card.querySelector('[data-action="rename"]').onclick = function () {
      const newTitle = prompt("Nouveau nom :", conversation.title);

      if (newTitle && newTitle.trim() !== "") {
        conversation.title = newTitle.trim();
        conversation.updatedAt = Date.now();
        saveAppState();
        renderHistory();
        renderMemory();
      }
    };

    card.querySelector('[data-action="favorite"]').onclick = function () {
      conversation.favorite = !conversation.favorite;
      conversation.updatedAt = Date.now();
      saveAppState();
      renderHistory();
      renderDashboard();
      renderMemory();
    };

    card.querySelector('[data-action="folder"]').onclick = function () {
      const folder = prompt("Dossier :", conversation.folder || "Général");

      if (folder && folder.trim() !== "") {
        conversation.folder = folder.trim();
        conversation.updatedAt = Date.now();
        saveAppState();
        renderHistory();
      }
    };

    card.querySelector('[data-action="tag"]').onclick = function () {
      const tag = prompt("Ajouter un tag :");

      if (tag && tag.trim() !== "") {
        conversation.tags = conversation.tags || [];
        conversation.tags.push(tag.trim());
        conversation.updatedAt = Date.now();
        saveAppState();
        renderHistory();
      }
    };

    card.querySelector('[data-action="export"]').onclick = function () {
      exportConversationAsTxt(conversation);
    };

    card.querySelector('[data-action="archive"]').onclick = function () {
      conversation.archived = !conversation.archived;
      conversation.updatedAt = Date.now();
      saveAppState();
      renderHistory();
      renderDashboard();
      renderMemory();
    };

    card.querySelector('[data-action="delete"]').onclick = function () {
      const confirmed = confirm("Supprimer cette conversation ?");

      if (confirmed === true) {
        appState.conversations = appState.conversations.filter(function (item) {
          return item.id !== conversation.id;
        });

        if (appState.activeConversationId === conversation.id) {
          appState.activeConversationId = null;
        }

        saveAppState();
        renderHistory();
        updateProfileStats();
        renderDashboard();
        renderMemory();
        showToast("Conversation supprimée");
      }
    };

    historyList.appendChild(card);
  });
}

function applyTheme() {
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const isLight = appState.settings.theme === "light" || (appState.settings.theme === "auto" && prefersLight);
  document.body.classList.remove("theme-classic", "theme-night", "theme-ice", "theme-aurora", "theme-pure");
  document.body.classList.add("theme-" + (appState.settings.lunaTheme || "classic"));
  document.body.classList.toggle("light-mode", isLight);
  document.body.classList.toggle("focus-mode", appState.settings.focusMode === true);
  document.body.classList.toggle("privacy-mode", appState.settings.privacyMode === true);
  lightModeButton.classList.toggle("active", appState.settings.theme === "light");
  darkModeButton.classList.toggle("active", appState.settings.theme === "dark");
  autoModeButton.classList.toggle("active", appState.settings.theme === "auto");
  premiumThemeButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.theme === appState.settings.lunaTheme);
  });
  document.body.classList.toggle("reduce-motion", appState.settings.reduceMotion === true);
  document.body.classList.remove("text-small", "text-large");

  if (appState.settings.textSize === "small") {
    document.body.classList.add("text-small");
  }

  if (appState.settings.textSize === "large") {
    document.body.classList.add("text-large");
  }
}

function applyToggles() {
  toggleButtons.forEach(function (button) {
    const key = button.dataset.setting;
    button.classList.toggle("on", appState.settings[key] === true);
  });

  updateWebPanel();
  updateAIConnectionStatus();
}

function applyAISettings() {
  responseLengthSelect.value = appState.settings.responseLength || "normal";
  creativitySelect.value = appState.settings.creativity || "medium";
  if (interventionLevelSelect) {
    interventionLevelSelect.value = appState.settings.interventionLevel || "medium";
  }
  if (projectInterventionInput) {
    projectInterventionInput.value = appState.settings.interventionLevel || "medium";
  }
  appState.settings.apiEndpoint = normalizeApiEndpoint(appState.settings.apiEndpoint);
  apiEndpointInput.value = appState.settings.apiEndpoint;
  userFirstNameInput.value = appState.memory.firstName || "";
  userPreferenceInput.value = appState.memory.preference || "";
  textSizeSelect.value = appState.settings.textSize || "normal";
  languageSelect.value = appState.settings.language || "fr";
  authNameInput.value = appState.account.name || "";
  authEmailInput.value = appState.account.email || "";
  profilePseudoInput.value = appState.account.name || "Joachim";
  profileAvatarInput.value = appState.account.avatar || "☾✦☽";
  profileColorInput.value = appState.account.color || "#afc6ff";
  profileStyleSelect.value = appState.account.style || "simple";
  quickNoteInput.value = appState.widgets.note || "";
  applyQuestionnaireValues();
  renderProfile();
  renderWidgets();
  updateAIConnectionStatus();
}

function updateAIConnectionStatus() {
  if (!aiConnectionStatus) {
    return;
  }

  if (appState.settings.realAI === true) {
    if (window.location.protocol === "file:") {
      aiConnectionStatus.textContent = "IA réelle activée. Mode fichier détecté : si Safari bloque l'appel, ouvre http://localhost:8787/luna.html.";
      return;
    }

    aiConnectionStatus.textContent = "IA réelle activée. Endpoint : " + normalizeApiEndpoint(appState.settings.apiEndpoint);
    return;
  }

  aiConnectionStatus.textContent = "Connexion IA réelle désactivée.";
}

function getAIStatusUrl() {
  const endpoint = normalizeApiEndpoint(appState.settings.apiEndpoint);

  try {
    const url = new URL(endpoint);
    url.pathname = url.pathname.replace(/\/api\/chat\/?$/, "/api/status");
    return url.toString();
  } catch (error) {
    return getDefaultApiEndpoint().replace("/api/chat", "/api/status");
  }
}

async function testAIConnection() {
  aiConnectionStatus.textContent = "Test de connexion en cours...";

  try {
    const result = await fetchFirstAvailable(getFallbackApiEndpoints(getAIStatusUrl()), {}, 6000);
    const response = result.response;
    appState.settings.apiEndpoint = result.endpoint.replace(/\/api\/status\/?$/, "/api/chat");
    apiEndpointInput.value = appState.settings.apiEndpoint;
    saveAppState();
    const data = await response.json();

    if (!response.ok || data.ok !== true) {
      throw new Error(data.error || "Réponse serveur invalide.");
    }

    aiConnectionStatus.textContent = data.hasApiKey
      ? "Serveur IA connecté. Clé API détectée. Modèle : " + data.model
      : "Serveur IA connecté, mais clé API manquante dans .env.";
  } catch (error) {
    aiConnectionStatus.textContent = error.name === "AbortError"
      ? "Le serveur IA ne répond pas assez vite. Relance node server.js."
      : "Serveur IA introuvable. Lance node server.js puis ouvre http://localhost:8787/luna.html.";
  }
}

function updateProfileStats() {
  const minutes = Math.max(1, Math.round((Date.now() - appState.stats.startedAt) / 60000));
  profileMessageCount.textContent = appState.stats.messages;
  profileConversationCount.textContent = appState.conversations.length;
  profileUsageTime.textContent = minutes + " min";
}

function exportConversationAsTxt(conversation) {
  const content = conversation.messages.map(function (message) {
    return `${message.sender.toUpperCase()} : ${message.type === "image" ? "[Image] " + message.fileName : message.content}`;
  }).join("\n\n");

  downloadFile(conversation.title + ".txt", content, "text/plain");
  showToast("Conversation exportée");
}

function exportAllConversations() {
  downloadFile("luna-conversations.json", JSON.stringify(appState.conversations, null, 2), "application/json");
  showToast("Export JSON prêt");
}

function downloadFile(fileName, content, type) {
  const blob = new Blob([content], { type: type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function importConversations(file) {
  const reader = new FileReader();

  reader.onload = function () {
    try {
      const imported = JSON.parse(reader.result);

      if (!Array.isArray(imported)) {
        throw new Error("Format invalide");
      }

      imported.forEach(function (conversation) {
        conversation.id = conversation.id || createId();
        conversation.messages = conversation.messages || [];
        conversation.tags = conversation.tags || [];
        conversation.folder = conversation.folder || "Général";
        conversation.createdAt = conversation.createdAt || Date.now();
        conversation.updatedAt = conversation.updatedAt || Date.now();
      });

      appState.conversations = imported.concat(appState.conversations);
      saveAppState();
      renderHistory();
      renderDashboard();
      showToast("Conversations importées");
    } catch (error) {
      showError("Fichier import invalide.");
    }
  };

  reader.onerror = function () {
    showError("Erreur de chargement.");
  };

  reader.readAsText(file);
}

function resetLuna() {
  const confirmed = confirm("Réinitialiser Luna et supprimer toutes les données locales ?");

  if (confirmed !== true) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function renderDashboard() {
  const favorites = appState.conversations.filter(function (conversation) {
    return conversation.favorite === true;
  });
  const recent = [...appState.conversations]
    .sort(function (a, b) {
      return b.updatedAt - a.updatedAt;
    })
    .slice(0, 3);

  dashboardConversationCount.textContent = appState.conversations.length;
  dashboardMessageCount.textContent = appState.stats.messages;
  dashboardFavoriteCount.textContent = favorites.length;
  dashboardRecentList.innerHTML = "";
  dashboardProjectList.innerHTML = "";
  dashboardNoteList.innerHTML = "";
  dashboardTaskList.innerHTML = "";

  if (recent.length === 0) {
    dashboardRecentList.innerHTML = '<p class="emptyState">Aucune conversation</p>';
    appState.projects.slice(0, 3).forEach(function (project) {
      const item = document.createElement("div");
      item.className = "recentItem";
      item.textContent = project.name;
      item.onclick = function () {
        showScreen("projects");
      };
      dashboardProjectList.appendChild(item);
    });

    appState.notes.slice(0, 3).forEach(function (note) {
      const item = document.createElement("div");
      item.className = "recentItem";
      item.textContent = note.title;
      item.onclick = function () {
        showScreen("notes");
      };
      dashboardNoteList.appendChild(item);
    });

    appState.tasks.filter(function (task) {
      return task.status !== "done";
    }).slice(0, 3).forEach(function (task) {
      const item = document.createElement("div");
      item.className = "recentItem";
      item.textContent = task.title + " • " + getProjectName(task.projectId) + " • " + getTaskPriorityLabel(task.priority);
      item.onclick = function () {
        showScreen("tasks");
      };
      dashboardTaskList.appendChild(item);
    });

    if (dashboardProjectList.innerHTML === "") {
      dashboardProjectList.innerHTML = '<p class="emptyState">Aucun projet</p>';
    }

    if (dashboardNoteList.innerHTML === "") {
      dashboardNoteList.innerHTML = '<p class="emptyState">Aucune note</p>';
    }

    if (dashboardTaskList.innerHTML === "") {
      dashboardTaskList.innerHTML = '<p class="emptyState">Aucune tache</p>';
    }

    renderWidgets();
    return;
  }

  recent.forEach(function (conversation) {
    const item = document.createElement("div");
    item.className = "recentItem";
    item.textContent = conversation.title;
    item.onclick = function () {
      openConversation(conversation.id);
    };
    dashboardRecentList.appendChild(item);
  });

  appState.projects.slice(0, 3).forEach(function (project) {
    const item = document.createElement("div");
    item.className = "recentItem";
    item.textContent = project.name;
    item.onclick = function () {
      showScreen("projects");
    };
    dashboardProjectList.appendChild(item);
  });

  appState.notes.slice(0, 3).forEach(function (note) {
    const item = document.createElement("div");
    item.className = "recentItem";
    item.textContent = note.title;
    item.onclick = function () {
      showScreen("notes");
    };
    dashboardNoteList.appendChild(item);
  });

  appState.tasks.filter(function (task) {
    return task.status !== "done";
  }).slice(0, 3).forEach(function (task) {
    const item = document.createElement("div");
    item.className = "recentItem";
    item.textContent = task.title + " • " + getProjectName(task.projectId) + " • " + getTaskPriorityLabel(task.priority);
    item.onclick = function () {
      showScreen("tasks");
    };
    dashboardTaskList.appendChild(item);
  });

  if (dashboardProjectList.innerHTML === "") {
    dashboardProjectList.innerHTML = '<p class="emptyState">Aucun projet</p>';
  }

  if (dashboardNoteList.innerHTML === "") {
    dashboardNoteList.innerHTML = '<p class="emptyState">Aucune note</p>';
  }

  if (dashboardTaskList.innerHTML === "") {
    dashboardTaskList.innerHTML = '<p class="emptyState">Aucune tache</p>';
  }

  renderWidgets();
}

function renderMemory() {
  const favorites = appState.conversations.filter(function (conversation) {
    return conversation.favorite === true;
  });
  const searchValue = (memorySearchInput?.value || "").toLowerCase();
  const categoryValue = memoryCategoryFilter?.value || "all";

  memoryNameText.textContent = appState.memory.firstName || "Joachim";
  memoryPreferenceText.textContent = appState.memory.preference || "Réponses claires";
  if (memoryInterventionText) {
    memoryInterventionText.textContent = getInterventionLabel(appState.settings.interventionLevel);
  }
  projectMemoryList.innerHTML = "";
  if (smartMemoryList) {
    smartMemoryList.innerHTML = "";
  }
  favoriteMemoryList.innerHTML = "";

  if (smartMemoryList) {
    const memories = appState.memory.memories
      .filter(function (memory) {
        const matchesCategory = categoryValue === "all" || memory.category === categoryValue;
        const matchesSearch = searchValue === ""
          || memory.title.toLowerCase().includes(searchValue)
          || memory.content.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;
      })
      .sort(function (a, b) {
        return b.updatedAt - a.updatedAt;
      });

    if (memories.length === 0) {
      smartMemoryList.innerHTML = '<p class="emptyState">Aucun souvenir important</p>';
    } else {
      memories.forEach(function (memory) {
        smartMemoryList.appendChild(createMemoryElement(memory));
      });
    }
  }

  if (appState.memory.projects.length === 0) {
    projectMemoryList.innerHTML = '<p class="emptyState">Aucun projet mémorisé</p>';
  } else {
    appState.memory.projects.forEach(function (project) {
      const item = document.createElement("div");
      item.className = "memoryItem";
      item.textContent = project;
      projectMemoryList.appendChild(item);
    });
  }

  if (favorites.length === 0) {
    favoriteMemoryList.innerHTML = '<p class="emptyState">Aucun favori</p>';
  } else {
    favorites.forEach(function (conversation) {
      const item = document.createElement("div");
      item.className = "memoryItem";
      item.textContent = conversation.title;
      favoriteMemoryList.appendChild(item);
    });
  }
}

function createMemoryElement(memory) {
  const item = document.createElement("article");
  item.className = "memoryItem";

  const title = document.createElement("strong");
  title.textContent = memory.title;

  const content = document.createElement("p");
  content.textContent = memory.content;

  const meta = document.createElement("div");
  meta.className = "memoryMeta";

  [
    getMemoryCategoryLabel(memory.category),
    getMemoryRetentionLabel(memory.retention),
    memory.sensitivity === "sensitive" ? "Sensible" : "Normal",
    getProjectName(memory.projectId)
  ].forEach(function (label) {
    const badge = document.createElement("span");
    badge.textContent = label;
    meta.appendChild(badge);
  });

  const actions = document.createElement("div");
  actions.className = "memoryActions";

  const editButton = document.createElement("button");
  editButton.textContent = "Modifier";
  editButton.onclick = function () {
    editMemory(memory.id);
  };

  const forgetButton = document.createElement("button");
  forgetButton.textContent = "Oublier";
  forgetButton.onclick = function () {
    deleteMemory(memory.id);
  };

  const blockButton = document.createElement("button");
  blockButton.textContent = "Bloquer";
  blockButton.onclick = function () {
    blockMemoryTopic(memory);
  };

  actions.appendChild(editButton);
  actions.appendChild(forgetButton);
  actions.appendChild(blockButton);

  item.appendChild(title);
  item.appendChild(content);
  item.appendChild(meta);
  item.appendChild(actions);
  return item;
}

function editMemory(memoryId) {
  const memory = appState.memory.memories.find(function (item) {
    return item.id === memoryId;
  });

  if (!memory) {
    showToast("Souvenir introuvable");
    return;
  }

  const newTitle = prompt("Titre du souvenir :", memory.title);

  if (!newTitle || newTitle.trim() === "") {
    return;
  }

  const newContent = prompt("Contenu du souvenir :", memory.content);

  if (!newContent || newContent.trim() === "") {
    return;
  }

  memory.title = newTitle.trim();
  memory.content = newContent.trim();
  memory.updatedAt = Date.now();
  saveAppState();
  renderMemory();
  showToast("Souvenir modifié");
}

function deleteMemory(memoryId) {
  const confirmed = confirm("Oublier ce souvenir ?");

  if (confirmed !== true) {
    return;
  }

  appState.memory.memories = appState.memory.memories.filter(function (item) {
    return item.id !== memoryId;
  });
  saveAppState();
  renderMemory();
  showToast("Souvenir supprimé");
}

function blockMemoryTopic(memory) {
  const topic = prompt("Sujet à ne plus retenir :", memory.title);

  if (!topic || topic.trim() === "") {
    return;
  }

  const cleanTopic = topic.trim();

  if (!appState.memory.blockedTopics.includes(cleanTopic)) {
    appState.memory.blockedTopics.push(cleanTopic);
  }

  deleteMemory(memory.id);
  saveAppState();
  showToast("Sujet bloqué pour la mémoire");
}

function renderProfile() {
  const avatar = appState.account.avatar || "☾✦☽";
  const name = appState.account.name || appState.memory.firstName || "Joachim";
  const color = appState.account.color || "#afc6ff";
  const personalization = appState.memory.personalization;

  profileAvatar.textContent = avatar;
  profileAvatar.style.color = color;
  profileAvatar.style.boxShadow = "0 0 46px " + color + "55";
  profileNameTitle.textContent = name;

  if (profileGoalText) {
    profileGoalText.textContent = personalization.goal || "Non défini";
  }

  if (profileHelpStyleText) {
    profileHelpStyleText.textContent = getHelpStyleLabel(personalization.helpStyle);
  }

  if (profileReviewText) {
    profileReviewText.textContent = getProfileReviewLabel();
  }
}

function getProfileReviewLabel() {
  const lastReview = appState.memory.personalization.lastProfileReviewAt;

  if (!lastReview) {
    return "Disponible";
  }

  const days = Math.floor((Date.now() - lastReview) / 86400000);

  if (days >= 30) {
    return "À mettre à jour";
  }

  return "Mis à jour il y a " + days + " j";
}

function applyQuestionnaireValues() {
  const personalization = appState.memory.personalization;

  if (profileGoalInput) {
    profileGoalInput.value = personalization.goal || "";
  }

  if (workRhythmSelect) {
    workRhythmSelect.value = personalization.workRhythm || "variable";
  }

  if (helpStyleSelect) {
    helpStyleSelect.value = personalization.helpStyle || "step";
  }

  if (mainDifficultySelect) {
    mainDifficultySelect.value = personalization.mainDifficulty || "focus";
  }

  if (paceSelect) {
    paceSelect.value = personalization.pace || "normal";
  }
}

function saveQuestionnaire() {
  const personalization = appState.memory.personalization;

  personalization.goal = profileGoalInput?.value.trim() || personalization.goal || "";
  personalization.workRhythm = workRhythmSelect?.value || "variable";
  personalization.helpStyle = helpStyleSelect?.value || "step";
  personalization.mainDifficulty = mainDifficultySelect?.value || "focus";
  personalization.pace = paceSelect?.value || "normal";
  personalization.onboardingCompleted = true;
  personalization.skippedQuestionnaire = false;
  personalization.profileVersion = (personalization.profileVersion || 1) + 1;
  personalization.lastProfileReviewAt = Date.now();

  appState.memory.preference = getHelpStyleLabel(personalization.helpStyle);
  saveAppState();
  renderMemory();
  renderProfile();
  applyQuestionnaireValues();
  showToast("Profil Luna mis à jour");
}

function skipQuestionnaire() {
  appState.memory.personalization.skippedQuestionnaire = true;
  saveAppState();
  showToast("Questionnaire passé");
}

function reviewProfile() {
  showScreen("settings");
  showToast("Questionnaire disponible dans Réglages");
}

function renderWidgets() {
  if (!quickTaskList) {
    return;
  }

  quickTaskList.innerHTML = "";

  if (appState.widgets.tasks.length === 0) {
    quickTaskList.innerHTML = '<p class="emptyState">Aucune tache rapide</p>';
    return;
  }

  appState.widgets.tasks.forEach(function (task) {
    const item = document.createElement("button");
    item.className = "quickTaskItem";
    item.classList.toggle("done", task.done === true);
    item.textContent = task.text;
    item.onclick = function () {
      task.done = !task.done;
      saveAppState();
      renderWidgets();
    };
    quickTaskList.appendChild(item);
  });
}

function addQuickTask() {
  const text = quickTaskInput.value.trim();

  if (text === "") {
    showToast("Ecris une tache.");
    return;
  }

  appState.widgets.tasks.push({
    id: createId(),
    text: text,
    done: false
  });
  quickTaskInput.value = "";
  saveAppState();
  renderWidgets();
  showToast("Tache ajoutee");
}

function createProject() {
  const name = projectInput.value.trim();

  if (name === "") {
    showToast("Ajoute un nom de projet.");
    return;
  }

  appState.projects.unshift({
    id: createId(),
    name: name,
    archived: false,
    durationType: projectDurationTypeInput?.value || "none",
    duration: projectDurationInput?.value.trim() || "",
    interventionLevel: projectInterventionInput?.value || appState.settings.interventionLevel,
    notes: [],
    tasks: [],
    conversations: [],
    createdAt: Date.now(),
    updatedAt: Date.now()
  });

  projectInput.value = "";
  if (projectDurationInput) {
    projectDurationInput.value = "";
  }
  if (projectDurationTypeInput) {
    projectDurationTypeInput.value = "none";
  }
  if (projectInterventionInput) {
    projectInterventionInput.value = appState.settings.interventionLevel;
  }
  saveAppState();
  renderProjects();
  renderDashboard();
  renderStats();
  showToast("Projet cree");
}

function renderProjects() {
  projectList.innerHTML = "";
  renderProjectSelects();

  if (appState.projects.length === 0) {
    projectList.innerHTML = '<p class="emptyState">Aucun projet pour le moment</p>';
    return;
  }

  appState.projects.forEach(function (project) {
    const linkedNotes = appState.notes.filter(function (note) {
      return note.projectId === project.id;
    });
    const linkedTasks = appState.tasks.filter(function (task) {
      return task.projectId === project.id;
    });
    const linkedConversations = appState.conversations.filter(function (conversation) {
      return conversation.projectId === project.id;
    });
    const projectDuration = project.duration
      ? " • " + project.duration
      : project.durationType === "estimate"
        ? " • durée à estimer"
        : "";
    const projectIntervention = getInterventionLabel(project.interventionLevel || appState.settings.interventionLevel);

    const card = document.createElement("article");
    card.className = "ecosystemItem";
    card.classList.toggle("archived", project.archived === true);
    card.innerHTML = `
      <div>
        <strong>${project.name}</strong>
        <span>${project.archived ? "Archive" : "Actif"} • ${linkedNotes.length} notes • ${linkedTasks.length} taches • ${linkedConversations.length} conversations${projectDuration} • ${projectIntervention}</span>
      </div>
      <div class="ecosystemActions">
        <button data-action="rename">Renommer</button>
        <button data-action="archive">${project.archived ? "Restaurer" : "Archiver"}</button>
        <button data-action="delete">Supprimer</button>
      </div>
    `;

    card.querySelector('[data-action="rename"]').onclick = function () {
      const newName = prompt("Nouveau nom du projet :", project.name);

      if (newName && newName.trim() !== "") {
        project.name = newName.trim();
        project.updatedAt = Date.now();
        saveAppState();
        renderProjects();
        renderDashboard();
      }
    };

    card.querySelector('[data-action="archive"]').onclick = function () {
      project.archived = !project.archived;
      project.updatedAt = Date.now();
      saveAppState();
      renderProjects();
      renderDashboard();
    };

    card.querySelector('[data-action="delete"]').onclick = function () {
      if (confirm("Supprimer ce projet ?") !== true) {
        return;
      }

      appState.projects = appState.projects.filter(function (item) {
        return item.id !== project.id;
      });
      saveAppState();
      renderProjects();
      renderDashboard();
      renderStats();
      showToast("Projet supprime");
    };

    projectList.appendChild(card);
  });
}

function createNote() {
  const title = noteTitleInput.value.trim();
  const content = noteContentInput.value.trim();

  if (title === "" && content === "") {
    showToast("Ecris une note.");
    return;
  }

  appState.notes.unshift({
    id: createId(),
    title: title || createHistoryTitle(content),
    content: content,
    projectId: noteProjectSelect.value,
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });

  noteTitleInput.value = "";
  noteProjectSelect.value = "";
  noteContentInput.value = "";
  saveAppState();
  renderNotes();
  renderProjects();
  renderDashboard();
  renderStats();
  showToast("Note ajoutee");
}

function renderNotes() {
  noteList.innerHTML = "";
  const notes = [...appState.notes].sort(function (a, b) {
    if (a.pinned !== b.pinned) {
      return a.pinned ? -1 : 1;
    }

    return b.updatedAt - a.updatedAt;
  });

  if (notes.length === 0) {
    noteList.innerHTML = '<p class="emptyState">Aucune note</p>';
    return;
  }

  notes.forEach(function (note) {
    const card = document.createElement("article");
    card.className = "ecosystemItem";
    card.classList.toggle("favorite", note.pinned === true);
    card.innerHTML = `
      <div>
        <strong>${note.pinned ? "★ " : ""}${note.title}</strong>
        <span>${getProjectName(note.projectId)} • ${note.content || "Note vide"}</span>
      </div>
      <div class="ecosystemActions">
        <button data-action="edit">Modifier</button>
        <button data-action="pin">${note.pinned ? "Désépingler" : "Épingler"}</button>
        <button data-action="delete">Supprimer</button>
      </div>
    `;

    card.querySelector('[data-action="edit"]').onclick = function () {
      const newContent = prompt("Modifier la note :", note.content);

      if (newContent !== null) {
        note.content = newContent.trim();
        note.updatedAt = Date.now();
        saveAppState();
        renderNotes();
        renderDashboard();
      }
    };

    card.querySelector('[data-action="pin"]').onclick = function () {
      note.pinned = !note.pinned;
      note.updatedAt = Date.now();
      saveAppState();
      renderNotes();
      renderDashboard();
    };

    card.querySelector('[data-action="delete"]').onclick = function () {
      if (confirm("Supprimer cette note ?") !== true) {
        return;
      }

      appState.notes = appState.notes.filter(function (item) {
        return item.id !== note.id;
      });
      saveAppState();
      renderNotes();
      renderProjects();
      renderDashboard();
      renderStats();
      showToast("Note supprimee");
    };

    noteList.appendChild(card);
  });
}

function createTask() {
  const title = taskTitleInput.value.trim();

  if (title === "") {
    showToast("Ajoute une tache.");
    return;
  }

  appState.tasks.unshift({
    id: createId(),
    title: title,
    projectId: taskProjectSelect.value,
    status: taskStatusInput.value,
    priority: taskPriorityInput.value,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });

  taskTitleInput.value = "";
  taskProjectSelect.value = "";
  taskStatusInput.value = "todo";
  taskPriorityInput.value = "normal";
  saveAppState();
  renderTasks();
  renderProjects();
  renderDashboard();
  renderStats();
  showToast("Tache ajoutee");
}

function getTaskStatusLabel(status) {
  if (status === "doing") {
    return "En cours";
  }

  if (status === "done") {
    return "Termine";
  }

  return "A faire";
}

function getTaskPriorityLabel(priority) {
  if (priority === "high") {
    return "Priorite haute";
  }

  if (priority === "low") {
    return "Priorite basse";
  }

  return "Priorite normale";
}

function renderTasks() {
  taskList.innerHTML = "";
  taskFilterButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.taskFilter === activeTaskFilter);
  });

  const tasks = appState.tasks.filter(function (task) {
    return activeTaskFilter === "all" || task.status === activeTaskFilter;
  });

  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="emptyState">Aucune tache</p>';
    return;
  }

  tasks.forEach(function (task) {
    const card = document.createElement("article");
    card.className = "ecosystemItem";
    card.classList.toggle("taskDone", task.status === "done");
    card.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <span>${getProjectName(task.projectId)} • ${getTaskStatusLabel(task.status)} • ${getTaskPriorityLabel(task.priority)}</span>
      </div>
      <div class="ecosystemActions">
        <button data-action="edit">Modifier</button>
        <button data-status="todo">A faire</button>
        <button data-status="doing">En cours</button>
        <button data-status="done">Terminer</button>
        <button data-action="delete">Supprimer</button>
      </div>
    `;

    card.querySelectorAll("[data-status]").forEach(function (button) {
      button.onclick = function () {
        task.status = button.dataset.status;
        task.updatedAt = Date.now();
        saveAppState();
        renderTasks();
        renderProjects();
        renderDashboard();
        renderStats();
      };
    });

    card.querySelector('[data-action="edit"]').onclick = function () {
      const newTitle = prompt("Modifier la tache :", task.title);

      if (newTitle && newTitle.trim() !== "") {
        task.title = newTitle.trim();
        task.updatedAt = Date.now();
        saveAppState();
        renderTasks();
        renderProjects();
        renderDashboard();
      }
    };

    card.querySelector('[data-action="delete"]').onclick = function () {
      appState.tasks = appState.tasks.filter(function (item) {
        return item.id !== task.id;
      });
      saveAppState();
      renderTasks();
      renderProjects();
      renderDashboard();
      renderStats();
      showToast("Tache supprimee");
    };

    taskList.appendChild(card);
  });
}

function runProjectAssistant(mode) {
  const project = appState.projects.find(function (item) {
    return item.id === projectAssistantSelect.value;
  });

  if (!project) {
    projectAssistantOutput.textContent = "Choisis d'abord un projet.";
    return;
  }

  const linkedNotes = appState.notes.filter(function (note) {
    return note.projectId === project.id;
  });
  const linkedTasks = appState.tasks.filter(function (task) {
    return task.projectId === project.id;
  });
  const openTasks = linkedTasks.filter(function (task) {
    return task.status !== "done";
  });
  const highTasks = linkedTasks.filter(function (task) {
    return task.priority === "high" && task.status !== "done";
  });

  if (mode === "summary") {
    projectAssistantOutput.textContent = `${project.name} : ${linkedNotes.length} notes, ${linkedTasks.length} taches, ${openTasks.length} encore ouvertes.`;
  }

  if (mode === "actions") {
    projectAssistantOutput.textContent = highTasks.length > 0
      ? `Actions proposees : commence par ${highTasks[0].title}, puis termine une tache en cours, puis ajoute une note de bilan.`
      : "Actions proposees : clarifier l'objectif, choisir 3 priorites, terminer une tache, puis faire un bilan.";
  }

  if (mode === "organize") {
    projectAssistantOutput.textContent = "Organisation : traite les priorites hautes, passe les prochaines taches en cours, puis archive le projet quand tout est termine.";
  }
}

function renderGlobalSearch() {
  const query = globalSearchInput.value.trim().toLowerCase();
  globalSearchResults.innerHTML = "";

  if (query === "") {
    return;
  }

  const results = [];
  appState.conversations.forEach(function (conversation) {
    if (conversation.title.toLowerCase().includes(query)) {
      results.push({ type: "Conversation", title: conversation.title, action: function () { openConversation(conversation.id); } });
    }
  });
  appState.projects.forEach(function (project) {
    if (project.name.toLowerCase().includes(query)) {
      results.push({ type: "Projet", title: project.name, action: function () { showScreen("projects"); } });
    }
  });
  appState.notes.forEach(function (note) {
    if ((note.title + " " + note.content).toLowerCase().includes(query)) {
      results.push({ type: "Note", title: note.title, action: function () { showScreen("notes"); } });
    }
  });
  appState.tasks.forEach(function (task) {
    if (task.title.toLowerCase().includes(query)) {
      results.push({ type: "Tache", title: task.title, action: function () { showScreen("tasks"); } });
    }
  });

  if (results.length === 0) {
    globalSearchResults.innerHTML = '<p class="emptyState">Aucun resultat</p>';
    return;
  }

  results.slice(0, 6).forEach(function (result) {
    const item = document.createElement("button");
    item.className = "globalResult";
    item.textContent = result.type + " • " + result.title;
    item.onclick = result.action;
    globalSearchResults.appendChild(item);
  });
}

function renderStats() {
  const doneTasks = appState.tasks.filter(function (task) {
    return task.status === "done";
  });
  const highTasks = appState.tasks.filter(function (task) {
    return task.priority === "high";
  });

  statsConversationCount.textContent = appState.conversations.length;
  statsProjectCount.textContent = appState.projects.length;
  statsNoteCount.textContent = appState.notes.length;
  statsTaskCount.textContent = appState.tasks.length;
  statsDoneTaskCount.textContent = doneTasks.length;
  statsHighTaskCount.textContent = highTasks.length;
}

function saveQuickNote() {
  appState.widgets.note = quickNoteInput.value;
  saveAppState();
}

function toggleFocusMode(forceValue) {
  appState.settings.focusMode = typeof forceValue === "boolean" ? forceValue : !appState.settings.focusMode;
  saveAppState();
  applyTheme();

  if (appState.settings.focusMode === true) {
    showScreen("chat");
    showToast("Mode Focus active");
  } else {
    showToast("Mode Focus quitte");
  }
}

function togglePrivacyMode() {
  appState.settings.privacyMode = !appState.settings.privacyMode;
  appState.settings.hideHistory = appState.settings.privacyMode;

  if (appState.settings.privacyMode === true) {
    appState.settings.memory = false;
    showToast("Confidentialite activee");
  } else {
    showToast("Confidentialite desactivee");
  }

  saveAppState();
  applyTheme();
  applyToggles();
  renderHistory();
}

function clearCurrentConversation() {
  const conversation = getActiveConversation();

  if (!conversation) {
    showError("Conversation introuvable.");
    return;
  }

  const confirmed = confirm("Effacer les messages de cette conversation ?");

  if (confirmed !== true) {
    return;
  }

  conversation.messages = [];
  conversation.updatedAt = Date.now();
  saveAppState();
  renderConversation(conversation);
  renderHistory();
  renderDashboard();
  showToast("Conversation effacee");
}

function selectLunaTool(toolName) {
  toolsPanel.classList.add("visible");
  showScreen("chat");

  const labels = {
    summary: "Résumer un texte",
    correct: "Corriger un texte",
    idea: "Générer une idée",
    plan: "Créer un plan",
    code: "Aider au code",
    translate: "Traduction",
    rewrite: "Reformulation"
  };

  toolDetailCard.innerHTML = `
    <strong>${labels[toolName] || "Outil Luna"}</strong>
    <span>Colle ton texte, ton idée ou ton besoin. Luna prépare un résultat local que tu peux réutiliser.</span>
    <textarea id="toolInput" class="toolInput" placeholder="Colle ton texte ou ton idée ici..."></textarea>
    <button class="glassAction fullButton" id="runToolButton">Lancer l'outil</button>
    <p class="toolOutput" id="toolOutput">Prêt.</p>
    <div class="toolResultActions">
      <button id="sendToolToChatButton">Envoyer dans le chat</button>
      <button id="saveToolAsNoteButton">Sauver en note</button>
    </div>
  `;

  document.querySelector("#runToolButton").onclick = function () {
    runLunaTool(toolName);
  };

  document.querySelector("#sendToolToChatButton").onclick = sendToolResultToChat;
  document.querySelector("#saveToolAsNoteButton").onclick = saveToolResultAsNote;
}

function runLunaTool(toolName) {
  const toolInput = document.querySelector("#toolInput");
  const toolOutput = document.querySelector("#toolOutput");
  const text = toolInput.value.trim();

  if (text === "") {
    toolOutput.textContent = "Ajoute un texte pour que Luna travaille dessus.";
    return;
  }

  toolOutput.textContent = createToolResult(toolName, text);
  showToast("Outil termine");
}

function createToolResult(toolName, text) {
  const shortText = createHistoryTitle(text);

  if (toolName === "summary") {
    return `Résumé clair :
- Sujet principal : ${shortText}
- Idée importante : ${text.split(".")[0] || shortText}
- Prochaine action : transformer ce texte en plan simple.`;
  }

  if (toolName === "correct") {
    return `Correction préparée :
${text}

Version conseillée :
Je garde ton idée, je rends le texte plus clair, plus propre et plus facile à lire.`;
  }

  if (toolName === "idea") {
    return `Idée générée :
Nom possible : ${shortText}
Problème : aider l'utilisateur à avancer plus vite.
Solution : une interface simple avec une action principale.
Fonctions clés : dashboard, assistant, sauvegarde, historique.`;
  }

  if (toolName === "plan") {
    return `Plan proposé :
1. Définir l'objectif
2. Lister les éléments nécessaires
3. Créer une première version simple
4. Tester
5. Améliorer le design
6. Ajouter l'intelligence`;
  }

  if (toolName === "code") {
    return `Aide au code :
1. HTML : créer la structure.
2. CSS : styliser les blocs.
3. JavaScript : récupérer les éléments avec querySelector.
4. Sauvegarde : utiliser localStorage.
5. Test : vérifier chaque bouton un par un.`;
  }

  if (toolName === "translate") {
    return `Traduction simulée en anglais :
${text}

Note : la vraie traduction IA sera connectée plus tard.`;
  }

  if (toolName === "rewrite") {
    return `Reformulation :
${text}

Version plus claire :
Je veux exprimer cette idée de façon simple, propre et compréhensible, en gardant le même sens.`;
  }

  return "Luna a préparé une réponse.";
}

function getCurrentToolResult() {
  const toolOutput = document.querySelector("#toolOutput");

  if (!toolOutput || toolOutput.textContent.trim() === "" || toolOutput.textContent.trim() === "Prêt.") {
    return "";
  }

  return toolOutput.textContent.trim();
}

function sendToolResultToChat() {
  const result = getCurrentToolResult();

  if (result === "") {
    showToast("Lance d'abord un outil.");
    return;
  }

  const conversation = ensureConversation();
  addMessage(result, "luna");
  saveMessageToConversation(conversation, {
    id: createId(),
    sender: "luna",
    type: "text",
    content: result,
    createdAt: Date.now()
  });
  showToast("Résultat envoyé dans le chat");
}

function saveToolResultAsNote() {
  const result = getCurrentToolResult();

  if (result === "") {
    showToast("Lance d'abord un outil.");
    return;
  }

  appState.notes.unshift({
    id: createId(),
    title: "Résultat outil Luna",
    content: result,
    projectId: "",
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  saveAppState();
  renderNotes();
  renderDashboard();
  renderStats();
  showToast("Résultat sauvé en note");
}

function startVoiceMode() {
  voicePanel.classList.add("visible");
  voiceStatus.textContent = "Luna écoute...";
  voiceTranscript.textContent = "Écoute simulée en cours...";
  setLogoState("listening");

  setTimeout(function () {
    const simulatedText = "Créer une idée d'application";
    voiceStatus.textContent = "Transcription prête";
    voiceTranscript.textContent = simulatedText;
    messageInput.value = simulatedText;
    setLogoState("normal");
    showToast("Transcription vocale prête");
  }, 1400);
}

function generateImage() {
  const prompt = imagePromptInput.value.trim();

  if (prompt === "") {
    showToast("Écris une description d'image.");
    return;
  }

  generatedGallery.innerHTML = "";

  for (let i = 1; i <= 4; i++) {
    const card = document.createElement("div");
    card.className = "generatedImageCard";
    card.textContent = "Image " + i + " • " + prompt;
    card.onclick = function () {
      card.classList.toggle("previewOpen");
    };
    generatedGallery.appendChild(card);
  }

  showToast("Image prête");
}

navButtons.forEach(function (button) {
  button.onclick = function () {
    showScreen(button.dataset.screen);
  };
});

sendButton.onclick = sendMessage;

messageInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

newChatButton.onclick = startNewConversation;
dashboardNewChatButton.onclick = startNewConversation;

microButton.onclick = function () {
  startVoiceMode();
};

dashboardVoiceButton.onclick = function () {
  showScreen("chat");
  startVoiceMode();
};

imageButton.onclick = openImagePicker;
imageInput.addEventListener("change", handleImageSelection);

plusButton.onclick = function () {
  webSearchPanel.classList.toggle("visible");
  imageGenerationPanel.classList.toggle("visible");
  toolsPanel.classList.toggle("visible");
};

dashboardImageButton.onclick = function () {
  showScreen("chat");
  imageGenerationPanel.classList.add("visible");
};

dashboardFocusButton.onclick = function () {
  toggleFocusMode(true);
};

startVoiceButton.onclick = startVoiceMode;
generateImageButton.onclick = generateImage;

webSearchButton.onclick = performWebSearch;
webSearchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    performWebSearch();
  }
});

historySearchInput.addEventListener("input", renderHistory);
historyTagInput.addEventListener("input", renderHistory);
historyFilterSelect.onchange = renderHistory;

sortHistoryButton.onclick = function () {
  sortNewestFirst = !sortNewestFirst;
  renderHistory();
};

lightModeButton.onclick = function () {
  appState.settings.theme = "light";
  saveAppState();
  applyTheme();
};

darkModeButton.onclick = function () {
  appState.settings.theme = "dark";
  saveAppState();
  applyTheme();
};

autoModeButton.onclick = function () {
  appState.settings.theme = "auto";
  saveAppState();
  applyTheme();
};

premiumThemeButtons.forEach(function (button) {
  button.onclick = function () {
    appState.settings.lunaTheme = button.dataset.theme;
    saveAppState();
    applyTheme();
    showToast("Theme Luna applique");
  };
});

toggleButtons.forEach(function (button) {
  button.onclick = function () {
    const key = button.dataset.setting;
    appState.settings[key] = !appState.settings[key];
    if (key === "realAI") {
      appState.settings.aiPreferenceSaved = true;
    }
    saveAppState();
    applyToggles();
  };
});

responseLengthSelect.onchange = function () {
  appState.settings.responseLength = responseLengthSelect.value;
  saveAppState();
};

textSizeSelect.onchange = function () {
  appState.settings.textSize = textSizeSelect.value;
  saveAppState();
  applyTheme();
};

languageSelect.onchange = function () {
  appState.settings.language = languageSelect.value;
  saveAppState();
  showToast("Langue enregistrée");
};

exportAllButton.onclick = exportAllConversations;

importButton.onclick = function () {
  importFileInput.click();
};

importFileInput.onchange = function () {
  const file = importFileInput.files[0];

  if (!file) {
    return;
  }

  importConversations(file);
};

resetLunaButton.onclick = resetLuna;

privacyModeButton.onclick = togglePrivacyMode;
clearCurrentChatButton.onclick = clearCurrentConversation;

focusModeButton.onclick = function () {
  toggleFocusMode();
};

focusExitButton.onclick = function () {
  toggleFocusMode(false);
};

loginTabButton.onclick = function () {
  appState.account.mode = "login";
  loginTabButton.classList.add("active");
  signupTabButton.classList.remove("active");
};

signupTabButton.onclick = function () {
  appState.account.mode = "signup";
  signupTabButton.classList.add("active");
  loginTabButton.classList.remove("active");
};

authSubmitButton.onclick = function () {
  appState.account.name = authNameInput.value.trim() || "Joachim";
  appState.account.email = authEmailInput.value.trim();
  appState.account.connected = true;
  appState.memory.firstName = appState.account.name;
  saveAppState();
  applyAISettings();
  renderMemory();
  showToast("Compte local prêt");
  showScreen("dashboard");
};

creativitySelect.onchange = function () {
  appState.settings.creativity = creativitySelect.value;
  saveAppState();
};

apiEndpointInput.onchange = function () {
  appState.settings.apiEndpoint = normalizeApiEndpoint(apiEndpointInput.value);
  apiEndpointInput.value = appState.settings.apiEndpoint;
  saveAppState();
  updateAIConnectionStatus();
};

testAIConnectionButton.onclick = testAIConnection;

saveMemoryButton.onclick = function () {
  appState.memory.firstName = userFirstNameInput.value.trim() || "Joachim";
  appState.memory.preference = userPreferenceInput.value.trim() || "Réponses claires et simples";
  if (interventionLevelSelect) {
    appState.settings.interventionLevel = interventionLevelSelect.value;
  }
  saveAppState();
  renderMemory();
  showToast("Mémoire Luna enregistrée");
};

if (saveQuestionnaireButton) {
  saveQuestionnaireButton.onclick = saveQuestionnaire;
}

if (skipQuestionnaireButton) {
  skipQuestionnaireButton.onclick = skipQuestionnaire;
}

if (reviewProfileButton) {
  reviewProfileButton.onclick = reviewProfile;
}

if (memorySearchInput) {
  memorySearchInput.addEventListener("input", renderMemory);
}

if (memoryCategoryFilter) {
  memoryCategoryFilter.onchange = renderMemory;
}

addProjectMemoryButton.onclick = function () {
  const project = projectMemoryInput.value.trim();

  if (project === "") {
    showToast("Ajoute un nom de projet.");
    return;
  }

  appState.memory.projects.push(project);
  projectMemoryInput.value = "";
  saveAppState();
  renderMemory();
  showToast("Projet mémorisé");
};

addQuickTaskButton.onclick = addQuickTask;

quickTaskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addQuickTask();
  }
});

quickNoteInput.addEventListener("input", saveQuickNote);

addProjectButton.onclick = createProject;

if (activeConversationProjectSelect) {
  activeConversationProjectSelect.onchange = function () {
    const conversation = getActiveConversation();

    if (!conversation) {
      return;
    }

    conversation.projectId = activeConversationProjectSelect.value;
    conversation.updatedAt = Date.now();
    saveAppState();
    renderProjects();
    renderDashboard();
    showToast("Conversation liée au projet");
  };
}

projectInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    createProject();
  }
});

addNoteButton.onclick = createNote;

addTaskButton.onclick = createTask;

taskTitleInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    createTask();
  }
});

taskFilterButtons.forEach(function (button) {
  button.onclick = function () {
    activeTaskFilter = button.dataset.taskFilter;
    renderTasks();
  };
});

summarizeProjectButton.onclick = function () {
  runProjectAssistant("summary");
};

actionsProjectButton.onclick = function () {
  runProjectAssistant("actions");
};

organizeProjectButton.onclick = function () {
  runProjectAssistant("organize");
};

globalSearchInput.addEventListener("input", renderGlobalSearch);

toolButtons.forEach(function (button) {
  button.onclick = function () {
    selectLunaTool(button.dataset.tool);
  };
});

toolShortcuts.forEach(function (button) {
  button.onclick = function () {
    selectLunaTool(button.dataset.tool);
  };
});

saveProfileButton.onclick = function () {
  appState.account.name = profilePseudoInput.value.trim() || "Joachim";
  appState.account.avatar = profileAvatarInput.value.trim() || "☾✦☽";
  appState.account.color = profileColorInput.value || "#afc6ff";
  appState.account.style = profileStyleSelect.value;
  appState.memory.firstName = appState.account.name;
  appState.memory.preference = "Style " + appState.account.style;
  saveAppState();
  renderProfile();
  renderMemory();
  applyAISettings();
  showToast("Profil personnalise");
};

lunaLogos.forEach(function (logo) {
  logo.onclick = function () {
    setLogoState("interacting");

    setTimeout(function () {
      setLogoState("normal");
    }, 350);
  };
});

loadAppState();
setupServerModeBanner();

if (appState.activeConversationId === null) {
  createConversation();
}

renderConversation(getActiveConversation());
renderHistory();
renderProjects();
renderNotes();
renderTasks();
renderStats();
applyTheme();
applyToggles();
applyAISettings();
updateProfileStats();
renderDashboard();
renderMemory();

if (
  appState.memory.personalization.onboardingCompleted !== true &&
  appState.memory.personalization.skippedQuestionnaire !== true
) {
  showToast("Questionnaire Luna disponible dans Réglages");
}
