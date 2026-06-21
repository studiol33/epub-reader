import { useMemo, useState } from "react";
import "./App.css";

type Book = {
  id: string;
  title: string;
  author: string;
  progress: number;
  highlights: number;
  status: "indexed" | "needs-index";
  format: "EPUB" | "PDF";
};

type Scope = "selection" | "chapter" | "read-so-far" | "whole-book";

const books: Book[] = [
  {
    id: "beginning-infinity",
    title: "The Beginning of Infinity",
    author: "David Deutsch",
    progress: 42,
    highlights: 18,
    status: "indexed",
    format: "EPUB",
  },
  {
    id: "outlive",
    title: "Outlive",
    author: "Peter Attia",
    progress: 71,
    highlights: 44,
    status: "indexed",
    format: "EPUB",
  },
  {
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    progress: 8,
    highlights: 5,
    status: "needs-index",
    format: "PDF",
  },
];

const scopeLabels: Record<Scope, string> = {
  selection: "Selection",
  chapter: "Chapter",
  "read-so-far": "Read so far",
  "whole-book": "Whole book",
};

function App() {
  const [activeBookId, setActiveBookId] = useState(books[0].id);
  const [scope, setScope] = useState<Scope>("read-so-far");
  const [cloudAllowed, setCloudAllowed] = useState(false);
  const [savedNotes, setSavedNotes] = useState(2);
  const [answerVariant, setAnswerVariant] = useState<"explain" | "cards">(
    "explain",
  );

  const activeBook = useMemo(
    () => books.find((book) => book.id === activeBookId) ?? books[0],
    [activeBookId],
  );

  const retrievalBoundary =
    scope === "read-so-far"
      ? "Chapters 1–4 only · future pages excluded"
      : scope === "selection"
        ? "Selected paragraph only"
        : scope === "chapter"
          ? "Current chapter only"
          : "Whole book · spoiler warning";

  return (
    <main className="app-shell">
      <aside className="library-rail" aria-label="Library">
        <div className="brand-block">
          <span className="brand-mark">L33</span>
          <div>
            <p className="eyebrow">Local-first prototype</p>
            <h1>Codex Reader</h1>
          </div>
        </div>

        <label className="search-box">
          <span>Search local library</span>
          <input placeholder="book, author, highlight…" />
        </label>

        <section className="book-stack" aria-label="Books">
          {books.map((book) => (
            <button
              key={book.id}
              className={`book-card ${book.id === activeBook.id ? "active" : ""}`}
              onClick={() => setActiveBookId(book.id)}
            >
              <span className="book-format">{book.format}</span>
              <strong>{book.title}</strong>
              <small>{book.author}</small>
              <div className="book-meta">
                <span>{book.progress}% read</span>
                <span>{book.highlights} notes</span>
              </div>
              <div className="progress-track">
                <span style={{ width: `${book.progress}%` }} />
              </div>
            </button>
          ))}
        </section>

        <div className="local-status">
          <strong>Local store</strong>
          <span>SQLite · EPUB files · embeddings</span>
          <span className="status-pill">No account required</span>
        </div>
      </aside>

      <section className="reader-pane" aria-label="Reader">
        <header className="reader-toolbar">
          <div>
            <p className="eyebrow">Chapter 4 · explanatory reach</p>
            <h2>{activeBook.title}</h2>
          </div>
          <div className="toolbar-actions">
            <button>Highlight</button>
            <button>Export MD</button>
            <button className="primary">Ask AI</button>
          </div>
        </header>

        <article className="book-page">
          <p className="dropcap">
            Good explanations are hard to vary. A serious reader should preserve
            the author’s argument first, then let AI inspect it without severing
            the source trail.
          </p>
          <p>
            The useful assistant is not the one that sounds clever. It is the one
            that can point back to the paragraph, chapter, and reading boundary
            that shaped the answer.
          </p>
          <blockquote>
            Explanatory reach matters because it constrains what counts as an
            acceptable interpretation.
            <span>Selected passage · EPUB CFI 4.12</span>
          </blockquote>
          <p>
            This prototype treats citations as product UI, not academic garnish:
            every answer needs a jump target before it is allowed to look done.
          </p>
        </article>

        <footer className="reader-footer">
          <span>{activeBook.progress}% read</span>
          <div className="long-progress">
            <span style={{ width: `${activeBook.progress}%` }} />
          </div>
          <span>{savedNotes} saved AI notes</span>
        </footer>
      </section>

      <aside className="ai-margin" aria-label="AI margin">
        <header>
          <p className="eyebrow">Grounded AI margin</p>
          <h2>Ask this book</h2>
        </header>

        <section className="control-card">
          <span className="control-label">Retrieval scope</span>
          <div className="scope-grid">
            {(Object.keys(scopeLabels) as Scope[]).map((item) => (
              <button
                key={item}
                className={scope === item ? "selected" : ""}
                onClick={() => setScope(item)}
              >
                {scopeLabels[item]}
              </button>
            ))}
          </div>
          <p>{retrievalBoundary}</p>
        </section>

        <section className="control-card model-card">
          <div>
            <span className="control-label">Model policy</span>
            <strong>{cloudAllowed ? "Cloud allowed" : "Ollama local"}</strong>
            <p>
              {cloudAllowed
                ? "Cloud fallback can be used for this query."
                : "No book text leaves this machine."}
            </p>
          </div>
          <button onClick={() => setCloudAllowed((value) => !value)}>
            {cloudAllowed ? "Disable cloud" : "Allow once"}
          </button>
        </section>

        <section className="answer-card">
          <div className="answer-tabs">
            <button
              className={answerVariant === "explain" ? "selected" : ""}
              onClick={() => setAnswerVariant("explain")}
            >
              Explain
            </button>
            <button
              className={answerVariant === "cards" ? "selected" : ""}
              onClick={() => setAnswerVariant("cards")}
            >
              Flashcards
            </button>
          </div>

          {answerVariant === "explain" ? (
            <div className="answer-body">
              <p>
                The selected passage argues that a good explanation narrows the
                field of acceptable interpretations. It is not just a summary;
                it is a constraint.
              </p>
              <div className="citation-card">
                <strong>Citation 4.12 · high match</strong>
                <span>
                  “Explanatory reach matters because it constrains what counts…”
                </span>
                <button>Jump to passage</button>
              </div>
            </div>
          ) : (
            <div className="flashcard-list">
              <div>
                <strong>Q</strong>
                <span>Why does explanatory reach matter?</span>
              </div>
              <div>
                <strong>A</strong>
                <span>It constrains plausible interpretations and reduces drift.</span>
              </div>
            </div>
          )}

          <button className="save-note" onClick={() => setSavedNotes((n) => n + 1)}>
            Save to Obsidian note
          </button>
        </section>

        <section className="state-card">
          <span className="control-label">Prototype state</span>
          <code>
            {JSON.stringify(
              {
                book: activeBook.id,
                scope,
                cloudAllowed,
                savedNotes,
                status: activeBook.status,
              },
              null,
              2,
            )}
          </code>
        </section>
      </aside>
    </main>
  );
}

export default App;
