python3 - <<'EOF'
import os, shutil

base = "novastack-it-support-assistant-main"
moves = {
    "ai.ts": "lib/ai.ts",
    "chat.ts": "lib/chat.ts",
    "chunk.ts": "lib/chunk.ts",
    "db.ts": "lib/db.ts",
    "embeddings.ts": "lib/embeddings.ts",
    "pdf.ts": "lib/pdf.ts",
    "prompt.ts": "lib/prompt.ts",
    "tools.ts": "lib/tools.ts",
    "read-pdf.ts": "scripts/read-pdf.ts",
    "test-chunks.ts": "scripts/test-chunks.ts",
    "try-embeddings.ts": "scripts/try-embeddings.ts",
    "documents.sql": "sql/documents.sql",
    "tickets.sql": "sql/tickets.sql",
    "page.tsx": "app/page.tsx",
}

for src, dst in moves.items():
    sp = os.path.join(base, src)
    dp = os.path.join(base, dst)
    if os.path.exists(sp):
        os.makedirs(os.path.dirname(dp), exist_ok=True)
        shutil.move(sp, dp)

extra_route = os.path.join(base, "route.ts")
if os.path.exists(extra_route):
    os.remove(extra_route)

preview = os.path.join(base, "preview.html")
if os.path.exists(preview):
    os.remove(preview)

print("Reorganized.")
EOF
