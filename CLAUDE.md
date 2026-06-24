# ClaudeAnleitung — Projektdokumentation

## Projektbeschreibung

SPA für Claude Code (VS Code Extension) mit zwei Rollen:

1. **Referenz** — strukturierte Doku zu Slash-Commands, Prompt-Vorlagen, Workflows,
   GitHub-Integration, Token-Management, VSCode, Skills und Hooks (Inhalte in `js/data.js`).
2. **Tägliches Werkzeug** — eigene Snippets anlegen/bearbeiten, „Zuletzt benutzt“-Verlauf,
   Command-Palette (Strg+K) und Export/Import. Diese Nutzerdaten liegen in `localStorage`.

Alle Inhalte sind auf Deutsch. Reines Frontend: statisch, vanilla JS, **kein Build-Schritt,
keine externen Abhängigkeiten außer Tailwind CDN, kein Server/keine API.** Läuft durch
Öffnen von `index.html` im Browser.

## Dateistruktur

```
ClaudeAnleitung/
├── index.html          # HTML-Gerüst: Sidebar-Nav, Section-Container,
│                       #   2 leere Modal-Backdrops (#snippet-modal, #palette-modal)
├── css/
│   └── style.css       # Themes (Light/Dark via CSS-Variablen), Komponenten-Styling
├── js/
│   ├── data.js         # ALLE Referenz-Inhalte im globalen DATA-Objekt
│   └── main.js         # Rendering-Funktionen + Interaktion + Nutzerdaten (localStorage)
└── CLAUDE.md           # Diese Projektdoku
```

## Kernprinzipien

**Daten niemals im HTML editieren.** Alle Referenz-Inhalte leben ausschließlich in `js/data.js` im globalen `DATA`-Objekt. Das HTML enthält nur leere Container-Divs (`<div id="commands-list">` usw.), die von `main.js` befüllt werden.

**Zwei Datenquellen:**
- **Referenz-Inhalte** → `DATA.<key>` in `data.js` (statisch, versioniert).
- **Nutzerdaten** → `localStorage` (Favoriten, Zuletzt benutzt, Meine Snippets). Stehen
  *nicht* in `data.js` und werden zur Laufzeit erzeugt. Einziger Backup-Weg: Export/Import.

**Render-Muster:** Pro Sektion gibt es:
- eine Datenquelle (`DATA.<key>` **oder** ein `localStorage`-Key)
- eine `render<Name>()`-Funktion in `main.js`
- einen `<section id="<key>">` im HTML mit einem Ziel-Div für die Ausgabe

## Git- & GitHub-Workflow (verbindlich)

Repository: https://github.com/henningwirtz/ClaudeTutorial (Branch `main`)

Nach **jeder** abgeschlossenen Änderung am Projekt gilt verbindlich:

1. **CLAUDE.md aktualisieren** — diese Projektdoku so anpassen, dass sie den neuen
   Stand widerspiegelt (neue Sektion, geändertes Render-Muster, neue DATA-Keys,
   localStorage-Keys, Konventionen usw.). Keine Änderung gilt als fertig, solange
   CLAUDE.md nicht den aktuellen Stand beschreibt.
2. **Committen** — aussagekräftige Commit-Message auf Deutsch.
3. **Automatisch nach `main` pushen** — `git push` ohne Rückfrage, sofort nach dem
   Commit. (Kein Build-/Test-Gate, da reines statisches Frontend; vorab `node --check
   js/main.js` als Syntax-Check.)

> Nur Projektdateien werden versioniert. Nutzerdaten (`localStorage`) und der
> Memory-Ordner unter `~/.claude/...` liegen außerhalb des Repos.

## Sektionen & DATA-Keys

| Tab / Sektion        | DATA-Key              | Render-Funktion       |
|----------------------|-----------------------|-----------------------|
| Favoriten            | localStorage          | `renderFavorites()`   |
| Zuletzt benutzt      | localStorage          | `renderRecents()`     |
| Meine Snippets       | localStorage          | `renderSnippets()`    |
| Slash Commands       | `DATA.commands`       | `renderCommands()`    |
| Prompt-Vorlagen      | `DATA.templateCategories` | `renderTemplates()` |
| Workflows            | `DATA.workflows`      | `renderWorkflows()`   |
| GitHub-Integration   | `DATA.github`         | `renderGithub()`      |
| Token-Management     | `DATA.tokens`         | `renderTokens()`      |
| VSCode-Integration   | `DATA.vscode`         | `renderVscode()`      |
| Skills               | `DATA.skills`         | `renderSkills()`      |
| Hooks & Automation   | `DATA.hooks`          | `renderHooks()`       |

> **Drei Sektionen ohne `DATA`-Key** (reine Nutzerdaten in `localStorage`): Favoriten,
> Zuletzt benutzt und Meine Snippets. Sie folgen dem gleichen Render-Muster, ihre
> Inhalte stehen aber nicht in `data.js`.

## Datenstrukturen

### Commands (`DATA.commands[]`)
```js
{ id, name, shortDesc, description, syntax, example, tip, tags[] }
```

### Template-Kategorien (`DATA.templateCategories[]`)
```js
{ id, name, icon, templates: [{ id, title, description, template, tags[] }] }
```

### Workflows (`DATA.workflows`)
Hierarchisch aufgebaut:
```js
{
  master: { title, description, steps[] },
  sub: [{ id, title, description, steps[], tips[], githubIntegration: { steps[], commands[] } }]
}
```
Der `master`-Block wird immer oben angezeigt (nicht als Akkordeon). Die `sub`-Einträge sind aufklappbare Akkordeon-Items mit optionalem GitHub-Integration-Block.

### GitHub (`DATA.github[]`)
```js
{ id, title, description, steps[], commands[]?, tips[]? }
```

### Tokens (`DATA.tokens[]`)
```js
{ id, title, icon, description, items[]?, table[]? }
```

### VSCode (`DATA.vscode[]`)
```js
{ id, title, icon, description, items[] }
```

### Skills (`DATA.skills[]`)
```js
{
  id, name, icon, shortDesc, description,
  usage,          // Syntax-String (wird als Code-Block gerendert)
  whenToUse,      // Wann ist dieser Skill sinnvoll?
  projectTypes[], // Badges: z. B. ["Neues Projekt", "CI/CD Integration"]
  steps[],        // { n, title, content } — nummerierte Schritte
  tips[],         // Kurze Tipp-Texte
  example         // Konkretes Beispiel (Code-Block)
}
```
Favoriten-Prefix: `sk-` (z. B. `sk-skill-init`)

### Hooks (`DATA.hooks[]`)
```js
{
  id, title, icon, description,
  steps[],        // { n, title, content }
  codeExample,    // settings.json JSON-Snippet (Code-Block mit Kopier-Button)
  tips[]
}
```
Favoriten-Prefix: `hk-` (z. B. `hk-hooks-intro`)

### Meine Snippets (Nutzerdaten, kein `DATA`-Key)
Eigene Prompts/Befehle des Nutzers, gespeichert in `localStorage` (Key
`claudeguide_snippets`):
```js
{ id, title, description, body, tags[] }   // id = Date.now().toString(36)
```
CRUD über `getSnippets()/saveSnippets()`, `openSnippetEditor(snippet?)` (Modal),
`deleteSnippet(id)`. Favoriten-/Recents-Prefix: `my-`. `findFavoriteEntry()` löst
`my-`-IDs aus `getSnippets()` auf.

### Zuletzt benutzt (Nutzerdaten, kein `DATA`-Key)
`localStorage`-Key `claudeguide_recents`: Array prefixed IDs (neueste zuerst,
dedupliziert, gekappt auf `RECENTS_MAX = 12`). `recordRecent(id)` wird beim Öffnen eines
Accordion-/Template-Items (`data-recent-id`), beim Kopieren via `makeCodeBlock(…, recentId)`
und bei Palette-Enter aufgerufen. Anzeige über `renderRecents()` (nutzt
`findFavoriteEntry()` wieder).

### localStorage-Keys (Überblick)

| Key                     | Inhalt                                              |
|-------------------------|-----------------------------------------------------|
| `claudeguide_favorites` | Array prefixed Item-IDs                             |
| `claudeguide_recents`   | Array prefixed Item-IDs (max 12, neueste zuerst)    |
| `claudeguide_snippets`  | Array `{ id, title, description, body, tags[] }`    |
| `cc-theme`              | `"light"` \| `"dark"`                               |

**Item-ID-Präfixe** (für Favoriten & Recents): `cmd-`, `tpl-`, `wf-`, `gh-`, `tok-`, `vs-`,
`sk-`, `hk-`, `my-` (eigene Snippets). `findFavoriteEntry(id)` löst jede prefixed ID in
`{ type, title, desc, section }` auf — zentrale Stelle für Favoriten- *und* Recents-Anzeige.

## Styling-Konventionen

- **Tailwind CSS** via CDN (utility-first, keine lokale Installation); Custom-Komponenten in `style.css`
- **Custom CSS-Variablen** in `style.css` für Themes — tatsächliche Namen (kein `-primary`-Suffix):
  `--bg`, `--bg-sidebar`, `--bg-card`, `--bg-code`, `--text`, `--text-muted`, `--text-code`,
  `--accent`, `--accent-light`, `--accent-hover`, `--border`, `--border-light`, `--shadow`,
  `--shadow-md`, `--cmd-bg`, `--cmd-text`, `--tip-bg`/`--tip-border`. **Immer Variablen nutzen**,
  damit neue UI automatisch themefähig ist (kein Hardcoding von Farben).
- **Light/Dark-Theme**: Umschaltung via `data-theme="dark"` am `<html>`-Element; Variablen werden
  im `[data-theme="dark"]`-Block überschrieben. Persistiert unter `localStorage`-Key `cc-theme`.
- Accent-Farbe Light: `#cc6b45`, Dark: `#e8835c` (Burnt Orange)
- Keine externen Bibliotheken außer Tailwind CDN

**Zentrale Komponenten-Klassen:** `.accordion-item`/`.accordion-trigger`/`.accordion-body`,
`.template-card`, `.code-block`/`.copy-btn`, `.fav-card` (auch für „Zuletzt benutzt“),
`.snippet-card`, `.modal-backdrop`/`.modal`/`.form-field`, `.palette`/`.palette-item`,
`.btn`/`.btn-primary`/`.icon-btn`. `.hidden` blendet Listen-Items bei Suche/Filter aus,
`.search-empty.visible` zeigt Leer-Hinweise.

## Interaktionslogik (main.js)

- **Suche**: Live-Filterung via `filterItems()` über alle Sektionen (alle haben `data-text` Attribut)
- **Akkordeon**: Click-Handler mit `aria-expanded`-Toggle via `setupAccordionItem()`
- **Copy-Buttons**: `makeCopyBtn()` + `makeCodeBlock()` — Clipboard API mit visuellem Feedback
- **Favoriten**: `localStorage`-Key `claudeguide_favorites` (Array von Item-IDs: `cmd-`, `tpl-`, `wf-`, `gh-`, `tok-`, `vs-`, `sk-`, `hk-`, `my-` als Präfixe)
- **Zuletzt benutzt**: `recordRecent(id)` + `renderRecents()`; Key `claudeguide_recents` (siehe Datenstrukturen)
- **Meine Snippets**: CRUD in `localStorage` (`claudeguide_snippets`) über `openSnippetEditor()` (Modal) + `renderSnippets()`; immer ausgeklappte Karten mit Copy/Bearbeiten/Löschen
- **Command-Palette**: `openPalette()` (Strg+K) — Overlay mit `buildSearchIndex()` über alle Sektionen inkl. eigener Snippets; ↑/↓ navigieren, Enter kopiert + springt zur Sektion, Esc schließt
- **Modals**: generische `openModal()/closeModal()` (CSS-Klasse `.modal-backdrop.open`); Backdrop-Klick und Esc schließen. Genutzt von Snippet-Editor und Palette
- **Export/Import**: `exportData()` lädt `claude-anleitung-backup.json` (`{ snippets, favorites, recents }`); `importData(file)` merged in `localStorage`
- **Tag-Filter Commands**: `COMMAND_FILTERS` Array in main.js, 8 Kategorien, filtert via `data-tags` Attribut; `filterCommandsByTag(id)` Funktion
- **Keyboard-Shortcuts**: `setupKeyboardShortcuts()` — Strg+K öffnet die Command-Palette, `/` fokussiert das Suchfeld, Escape schließt offene Modals bzw. das Suchfeld
- **Scroll-to-top**: `setupScrollToTop()` — Button erscheint ab 300px Scroll, Fixed-Position rechts unten
- **GitHub-Integration-Block**: `makeGithubIntegrationBlock()` — verschachteltes Akkordeon in Subworkflows
- **IntersectionObserver**: Hebt aktiven Sidebar-Link beim Scrollen hervor
- **Mobile**: Hamburger-Menü mit Backdrop
- **Skill-Badges**: `.skill-badges` + `.skill-badge` CSS-Klassen für `projectTypes`-Anzeige in Skills-Sektion

## Hinweise für Änderungen

- Neue Sektion: 1) `DATA.<key>` in data.js anlegen, 2) `render<Name>()` in main.js schreiben, 3) Sidebar-Link + `<section>` in index.html ergänzen, 4) `<div class="search-empty" id="<key>-empty">` in der Section hinzufügen, 5) `filterItems()` + Empty-Toggle in `setupSearch()` ergänzen, 6) `render<Name>()` im `DOMContentLoaded`-Block aufrufen, 7) `findFavoriteEntry()` um neues Prefix erweitern, 8) gerendertem Item `data-recent-id="<prefix>-<id>"` setzen (für „Zuletzt benutzt“)
- **Empty-State-Konvention**: Sektionen mit statischem `DATA` nutzen genau ein `id="<key>-empty"` (Klasse `search-empty`). Nutzerdaten-Sektionen haben **zwei** Zustände: `id="<key>-empty"` (Klasse `favorites-empty`, „noch nichts vorhanden“, via `style.display` in der `render`-Funktion) **und** `id="<key>-search-empty"` (Klasse `search-empty`, „Suche ohne Treffer“, via `setupSearch()`). Vorbild: Sektion `snippets`.
- **Nach jeder Änderung an Nutzerdaten** die betroffenen Render-Funktionen erneut aufrufen — typisch `renderSnippets()`, `renderFavorites()` und `renderRecents()` zusammen, damit Querverweise (Favorit/Recent eines Snippets) konsistent bleiben.
- XSS-Schutz: Nutzereingaben immer durch `escapeHtml()` jagen; `innerHTML` nur für explizit als HTML markierte Felder (step.content, tip mit allowHtml=true). Snippet-Felder (Titel/Body/Tags) immer via `textContent` setzen, nie via `innerHTML`.
- Akkordeon-Items immer mit `role="button"`, `aria-expanded`, `tabindex="0"` und Keyboard-Handler erstellen
- Template-Kategorien: Prefix `tpl-` für Favoriten-IDs; `data-category` für Kategorie-Filter
- Skills: Felder `usage` und `example` werden als Code-Block mit Copy-Button gerendert
- Hooks: Feld `codeExample` wird als Code-Block mit Copy-Button gerendert (settings.json JSON)
- Copy-Button mit Recents-Tracking: `makeCodeBlock(text, label, recentId)` bzw. `makeCopyBtn(text, inline, recentId)` — den `recentId` (prefixed ID) nur am *primären* Inhalt eines Items übergeben.
- Initialisierungs-Reihenfolge in `DOMContentLoaded`: erst alle `render*()` (inkl. `renderSnippets`), dann `renderFavorites()`/`renderRecents()`, dann `setupSnippetsUI()`/`setupSearch()`/`setupNavHighlight()`/`setupKeyboardShortcuts()`/`setupScrollToTop()`.
- Kein Build/Test-Setup: Syntax-Check mit `node --check js/main.js`; Funktionsprüfung durch Öffnen von `index.html` im Browser.
- **Abschluss jeder Änderung** (siehe „Git- & GitHub-Workflow"): CLAUDE.md aktualisieren, committen und automatisch nach `main` pushen.
