# EPUB AI Reader Prototype

Local-first Tauri + React prototype for a citation-grounded EPUB/PDF AI reader.

## What this prototype tests

- Whether the three-pane reading surface feels right:
  - local library
  - reader page
  - grounded AI margin
- Whether citation-first AI should be visible in the core UI, not hidden in chat.
- Whether retrieval scope controls are understandable: selection, chapter, read-so-far, whole book.
- Whether a local/cloud model policy can be made explicit per query.

## Stack

- Tauri 2 shell
- React 19 + TypeScript
- Vite
- CSS-only prototype UI

Planned next layers:

- SQLite for books, reading positions, annotations and AI cache
- epub.js for EPUB rendering
- PDF.js for PDF rendering
- Ollama for local model calls
- sqlite-vec or LanceDB for embeddings
- Markdown/Obsidian export first

## Run the prototype

Install dependencies:

```bash
npm install
```

Run the web prototype:

```bash
npm run dev
```

Run the Tauri desktop shell once Rust is installed:

```bash
npm run tauri dev
```

## Prerequisite note

This machine currently has Node/npm but not Rust/Cargo in `PATH`. Tauri desktop development requires Rust:

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

After installing Rust, restart the terminal/session and run `npm run tauri dev`.
