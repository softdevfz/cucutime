# Cucutime — Kids Song API, MCP Server & CLI

Generate **personalized children's-song ideas** — title, music style, companion character, chorus and a lyric outline — for any child's **name** and **theme**. Free, no API key.

> [Cucutime](https://cucutime.org) makes personalized songs and animated music videos for kids. This is the developer / AI-agent surface: a JSON **API**, a remote **MCP server**, and a **CLI**.

🌐 **Site:** https://cucutime.org  ·  🛠️ **Dev hub:** https://cucutime.org/developers

---

## 🤖 Remote MCP server

Add Cucutime to **Claude**, **Cursor**, or any MCP-compatible client (Streamable HTTP — no install, no key):

```json
{
  "mcpServers": {
    "cucutime": { "url": "https://cucutime.org/mcp" }
  }
}
```

**Tools**
- `generate_song_idea` — a personalized song concept for a given `name`, `theme`, `language`.
- `get_song_for_name` — Cucutime's page (as Markdown) for a popular child name.

Descriptor: https://cucutime.org/.well-known/mcp.json

## 🔌 API

```bash
curl "https://cucutime.org/api/song-idea?name=Mia&theme=space&lang=en"
```

Returns a JSON song concept (title, `musicStyle`, `companionCharacter`, `chorusSeed`, `lyricIdeas`, and a link to a free sample). Params: `name` (required), `theme`, `lang` (`en`/`es`/`pt`).

- OpenAPI 3.1 spec: https://cucutime.org/api/openapi.json
- Plugin manifest: https://cucutime.org/.well-known/ai-plugin.json

## ⌨️ CLI

```bash
npx cucutime Mia --theme space --lang en
```

## 📄 Markdown for LLMs

Append `.md` to any name / product / blog URL for clean Markdown an LLM can read directly:

```
https://cucutime.org/song-for/olivia.md
https://cucutime.org/cancion-para/sofia.md
https://cucutime.org/personalized-songs-for-kids.md
```

Also: [`llms.txt`](https://cucutime.org/llms.txt) · [`llms-full.txt`](https://cucutime.org/llms-full.txt)

## License

MIT © BrainyStack LLC
