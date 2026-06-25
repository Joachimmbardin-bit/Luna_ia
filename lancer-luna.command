#!/bin/zsh
cd "$(dirname "$0")"

NODE_BUNDLE="/Users/fanybardin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"

if [ -x "$NODE_BUNDLE" ]; then
  NODE_BIN="$NODE_BUNDLE"
else
  NODE_BIN="$(command -v node)"
fi

if [ -z "$NODE_BIN" ]; then
  echo "Node.js est introuvable. Installe Node.js ou lance Luna depuis Codex."
  read "?Appuie sur Entrée pour fermer."
  exit 1
fi

echo "Démarrage de Luna..."
"$NODE_BIN" server.js &
SERVER_PID=$!

sleep 1
open "http://localhost:8787/luna.html"

echo "Luna est ouverte : http://localhost:8787/luna.html"
echo "Garde cette fenêtre ouverte pendant que tu utilises Luna."
wait "$SERVER_PID"
