const DATA = {

  commands: [
    {
      id: 'init',
      name: '/init',
      shortDesc: 'CLAUDE.md initialisieren',
      description: 'Analysiert die gesamte Codebase und erstellt eine CLAUDE.md mit Projektstruktur, Build-Befehlen und Konventionen. Gibt zukünftigen Claude-Instanzen sofort Kontext über das Projekt.',
      syntax: '/init',
      example: '/init\n\n→ Claude scannt die Codebase, liest package.json, Configs usw.\n→ Erstellt CLAUDE.md mit Projektstruktur, Build-Befehlen und Konventionen\n\nDanach manuell ergänzen:\n# Wichtige Konventionen\n- Wir nutzen Zustand statt Redux\n- Commits nach Conventional Commits\n- Tests immer mit Jest + React Testing Library',
      tip: 'Nach dem Erstellen die CLAUDE.md manuell um Team-Standards, häufige Befehle und wichtige Architektur-Entscheidungen ergänzen.',
      tags: ['setup', 'projekt', 'konfiguration', 'start']
    },
    {
      id: 'review',
      name: '/review',
      shortDesc: 'Code-Review des aktuellen Diffs',
      description: 'Reviewt alle seit dem letzten Commit geänderten Dateien. Mit dem Suffix <code>ultra</code> wird ein tiefgehender Multi-Agenten-Review gestartet, der auch subtile Probleme findet.',
      syntax: '/review [low|medium|high|max|ultra]',
      example: '/review\n/review ultra\n/review high',
      tip: 'Vor jedem Commit /review ausführen. <code>/review ultra</code> für kritische Änderungen (dauert länger, kostet mehr Tokens).',
      tags: ['review', 'qualität', 'commit', 'pr']
    },
    {
      id: 'fix',
      name: '/fix',
      shortDesc: 'Fehler direkt beheben',
      description: 'Claude analysiert den aktuellen Kontext und behebt gefundene Fehler, Lint-Probleme oder TypeScript-Fehler direkt. Ideal nach einem fehlgeschlagenen Build oder Test.',
      syntax: '/fix',
      example: '/fix',
      tip: 'Terminal-Output oder Fehlermeldung vorher in den Chat kopieren, damit Claude den richtigen Kontext hat.',
      tags: ['debugging', 'fehler', 'lint', 'typescript']
    },
    {
      id: 'explain',
      name: '/explain',
      shortDesc: 'Code erklären lassen',
      description: 'Erklärt markierten Code, eine Funktion oder eine ganze Datei. Kann auf verschiedene Abstraktionsebenen eingehen – von Zeile für Zeile bis zum Architektur-Überblick.',
      syntax: '/explain [Datei oder Selektion]',
      example: '/explain\n/explain src/auth/middleware.ts',
      tip: 'Code in VS Code markieren und dann /explain eingeben – Claude erklärt genau die aktuelle Selektion.',
      tags: ['verstehen', 'lernen', 'dokumentation', 'onboarding']
    },
    {
      id: 'test',
      name: '/test',
      shortDesc: 'Tests generieren & ausführen',
      description: 'Generiert Unit- oder Integrationstests für den aktuellen Code. Kann auch bestehende Tests ausführen und bei Fehlern direkt fixen.',
      syntax: '/test [--fix]',
      example: '/test\n/test --fix',
      tip: 'Mit /test --fix werden nach dem Test-Run Fehler automatisch gefixt und die Tests erneut ausgeführt.',
      tags: ['tests', 'qualität', 'tdd', 'unit-test']
    },
    {
      id: 'commit',
      name: '/commit',
      shortDesc: 'Commit-Message generieren',
      description: 'Analysiert den aktuellen Diff und erstellt eine strukturierte Commit-Message nach Conventional Commits. Staged alle relevanten Änderungen und öffnet den Commit-Dialog.',
      syntax: '/commit',
      example: 'git add src/auth/login.ts src/auth/types.ts\n/commit\n\n→ Claude analysiert den Diff und schlägt vor:\nfeat(auth): add JWT refresh token logic\n\n- Implement token refresh on 401 response\n- Add RefreshToken type to auth types\n- Handle concurrent refresh requests',
      tip: 'Vorher mit <code>git add</code> nur die relevanten Dateien stagen – Claude committet nur was gestaged ist.',
      tags: ['git', 'commit', 'github', 'conventional-commits']
    },
    {
      id: 'pr',
      name: '/pr',
      shortDesc: 'Pull Request beschreiben',
      description: 'Erstellt einen vollständigen PR-Titel und eine strukturierte Beschreibung basierend auf dem Branch-Diff. Enthält Summary, Änderungen und Testhinweise.',
      syntax: '/pr',
      example: '/pr',
      tip: 'Auf dem Feature-Branch ausführen. Die generierte Beschreibung direkt in das GitHub-PR-Formular einfügen.',
      tags: ['github', 'pr', 'pull-request', 'dokumentation']
    },
    {
      id: 'search',
      name: '/search',
      shortDesc: 'Codebase durchsuchen',
      description: 'Semantische Suche über die gesamte Codebase. Findet Funktionen, Typen, Verwendungen und Muster – auch wenn der genaue Name nicht bekannt ist.',
      syntax: '/search [Begriff oder Beschreibung]',
      example: '/search "Authentifizierung"\n/search "wo wird der User-Token gesetzt?"',
      tip: 'Natürlichsprachliche Beschreibungen funktionieren oft besser als exakte Symbolnamen.',
      tags: ['suche', 'navigation', 'codebase', 'symbol']
    },
    {
      id: 'memory',
      name: '/memory',
      shortDesc: 'Persistenten Speicher verwalten',
      description: 'Zeigt gespeicherte Fakten über das Projekt an, bearbeitet sie oder fügt neue hinzu. Memories bleiben über Sessions hinweg erhalten und geben Claude dauerhaften Kontext.',
      syntax: '/memory',
      example: '/memory\n\n→ Zeigt gespeicherte Fakten an, z. B.:\n  • "Wir nutzen Zustand statt Redux"\n  • "API-Base-URL: https://api.example.com/v2"\n\nFakten hinzufügen (im Chat):\n"Merke dir: Wir deployen immer freitags nicht."\n\nFakten löschen:\n"Vergiss: Wir deployen immer freitags nicht."',
      tip: 'Wichtige Entscheidungen (z. B. "wir nutzen Zustand statt Redux"), Team-Konventionen und Architektur-Fakten dort speichern.',
      tags: ['memory', 'kontext', 'persistenz', 'konfiguration']
    },
    {
      id: 'clear',
      name: '/clear',
      shortDesc: 'Kontext zurücksetzen',
      description: 'Löscht den gesamten Gesprächsverlauf und startet eine frische Session. Sinnvoll nach einem abgeschlossenen Task oder wenn der Kontext zu groß geworden ist.',
      syntax: '/clear',
      example: '// Nach einer langen Debugging-Session:\n/clear\n\n→ Gesprächsverlauf gelöscht, frische Session\n\n// Danach direkt neuen Task starten:\n"Implementiere jetzt das Login-Formular\nlaut CLAUDE.md Konventionen."',
      tip: 'Wenn Claude beginnt, sich selbst zu widersprechen oder Kontext zu verlieren – /clear und neu starten.',
      tags: ['kontext', 'reset', 'session']
    },
    {
      id: 'compact',
      name: '/compact',
      shortDesc: 'Kontext komprimieren',
      description: 'Fasst den bisherigen Gesprächsverlauf zusammen und reduziert den Token-Verbrauch, ohne alle Informationen zu verlieren. Ideal bei langen Sessions.',
      syntax: '/compact',
      example: '// Nach 2 Stunden Arbeit an einem Feature:\n/compact\n\n→ Claude fasst zusammen:\n  "Wir haben UserAuth implementiert, JWT-Refresh\n   hinzugefügt und 3 Tests geschrieben. Offen:\n   Logout-Endpoint und E2E-Tests."\n\n// Session läuft weiter – ohne Kontextverlust',
      tip: 'Regelmäßig in langen Sessions verwenden, bevor das Kontext-Limit erreicht wird.',
      tags: ['kontext', 'tokens', 'performance', 'session']
    },
    {
      id: 'plan',
      name: '/plan',
      shortDesc: 'Implementierungsplan erstellen',
      description: 'Wechselt in den Plan-Modus: Claude entwirft einen detaillierten Plan, bevor es mit der Implementierung beginnt. Ideal für komplexe Features oder Architektur-Entscheidungen.',
      syntax: '/plan',
      example: '"Ich möchte einen Export-Button hinzufügen,\nder alle Tabellenzeilen als CSV herunterlädt."\n/plan\n\n→ Claude erstellt Plan:\n  1. CSVUtils-Funktion in utils/csv.ts\n  2. ExportButton-Komponente\n  3. Integration in TableView\n  4. Tests für CSVUtils\n\n→ Du genehmigst → Claude implementiert',
      tip: 'Besonders bei Features mit vielen Abhängigkeiten – erst planen und freigeben, dann coden.',
      tags: ['planung', 'architektur', 'feature', 'komplex']
    },
    {
      id: 'config',
      name: '/config',
      shortDesc: 'Einstellungen öffnen',
      description: 'Öffnet die Claude Code Konfiguration. Hier können Permissions, Hooks, Modell-Auswahl und weitere Einstellungen dauerhaft verwaltet werden.',
      syntax: '/config',
      example: '/config\n\n→ Einstellungs-Panel öffnet sich. Dort z. B.:\n\nPermissions → "npm run test" dauerhaft erlauben\nModell → claude-sonnet-4-6 auswählen\nHooks → Befehl nach jedem Tool-Call ausführen\n\n// Alternativ: settings.json direkt bearbeiten\n// unter ~/.claude/settings.json',
      tip: 'Über /config können Permission-Prompts für häufige Befehle einmalig genehmigt werden – spart Zeit.',
      tags: ['konfiguration', 'settings', 'permissions']
    },
    {
      id: 'help',
      name: '/help',
      shortDesc: 'Hilfe & alle Commands',
      description: 'Zeigt alle verfügbaren Slash Commands und Keyboard Shortcuts an. Guter Startpunkt für neue Nutzer oder wenn man einen Command vergessen hat.',
      syntax: '/help',
      example: '/help\n\n→ Zeigt alle verfügbaren Slash Commands:\n  /init      – CLAUDE.md initialisieren\n  /review    – Code-Review starten\n  /fix       – Fehler beheben\n  /test      – Tests generieren\n  /commit    – Commit-Message erstellen\n  /plan      – Implementierungsplan\n  /compact   – Kontext komprimieren\n  /clear     – Session zurücksetzen\n  /config    – Einstellungen öffnen\n  ... und mehr',
      tip: 'Auch in VS Code: Strg+Shift+P → "Claude Code" für alle registrierten Extension-Befehle.',
      tags: ['hilfe', 'übersicht', 'commands', 'shortcuts']
    },
    {
      id: 'shortcuts',
      name: 'Keyboard Shortcuts',
      shortDesc: 'Tastaturkürzel für effizientes Arbeiten',
      description: 'Claude Code in VS Code unterstützt verschiedene Tastaturkürzel für schnelleres Arbeiten ohne Maus.',
      syntax: '',
      example: 'Escape        → Laufende Antwort abbrechen\nCtrl+Enter    → Prompt absenden\nCtrl+C        → Aktuelle Aufgabe abbrechen\n↑ / ↓         → Prompt-Verlauf durchsuchen\nCtrl+L        → Entspricht /clear\nCtrl+R        → /review starten',
      tip: 'Shortcuts können in den VS Code Keybindings (keybindings.json) individuell angepasst werden.',
      tags: ['shortcuts', 'keyboard', 'effizienz', 'tastatur']
    }
  ],

  templateCategories: [
    {
      id: 'debugging',
      name: 'Debugging',
      icon: '🐛',
      templates: [
        {
          id: 'debug-error',
          title: 'Fehlermeldung analysieren',
          description: 'Für unbekannte Fehler mit Stack Trace',
          template: [
            'Ich erhalte folgenden Fehler:',
            '',
            '```',
            '[FEHLERMELDUNG / STACK TRACE HIER EINFÜGEN]',
            '```',
            '',
            'Kontext:',
            '- Relevante Datei: [PFAD]',
            '- Was ich getan habe: [AKTION]',
            '- Erwartetes Verhalten: [WAS SOLLTE PASSIEREN]',
            '',
            'Bitte analysiere die Ursache und schlage einen konkreten Fix vor.'
          ].join('\n'),
          tags: ['debug', 'error', 'stack-trace']
        },
        {
          id: 'debug-unexpected',
          title: 'Unerwartetes Verhalten untersuchen',
          description: 'Wenn der Code läuft, aber falsche Ergebnisse liefert',
          template: [
            'Meine Funktion `[FUNKTIONSNAME]` liefert unerwartete Ergebnisse.',
            '',
            'Erwartet: [ERWARTETER WERT/VERHALTEN]',
            'Erhalten:  [TATSÄCHLICHER WERT/VERHALTEN]',
            '',
            'Hier ist die relevante Implementierung:',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            'Bitte analysiere, warum das Ergebnis abweicht, und fixe das Problem.'
          ].join('\n'),
          tags: ['debug', 'bug', 'logik']
        }
      ]
    },
    {
      id: 'feature',
      name: 'Feature implementieren',
      icon: '⚡',
      templates: [
        {
          id: 'feature-new',
          title: 'Neues Feature umsetzen',
          description: 'Von der Anforderung zu fertigem, getestetem Code',
          template: [
            'Implementiere folgendes Feature:',
            '',
            '**Anforderung:** [BESCHREIBUNG]',
            '',
            '**Akzeptanzkriterien:**',
            '- [ ] [KRITERIUM 1]',
            '- [ ] [KRITERIUM 2]',
            '- [ ] [KRITERIUM 3]',
            '',
            '**Technischer Kontext:**',
            '- Relevante Dateien: [DATEIPFADE]',
            '- Tech Stack / Frameworks: [TECH STACK]',
            '- Ähnliche Implementierung als Referenz: [PFAD falls vorhanden]',
            '',
            'Bitte erstelle zuerst einen kurzen Plan, bevor du mit der Implementierung beginnst.'
          ].join('\n'),
          tags: ['feature', 'implementierung', 'anforderung']
        },
        {
          id: 'feature-api',
          title: 'API-Endpoint erstellen',
          description: 'Neuen Endpoint mit Validierung und Tests',
          template: [
            'Erstelle einen neuen API-Endpoint:',
            '',
            '**Route:** [HTTP-METHODE] [PFAD]',
            '**Zweck:** [BESCHREIBUNG]',
            '',
            '**Request Body / Parameter:**',
            '```json',
            '{',
            '  "[FELD]": "[TYP]"',
            '}',
            '```',
            '',
            '**Erwartete Response:**',
            '```json',
            '{',
            '  "[FELD]": "[WERT]"',
            '}',
            '```',
            '',
            '**Anforderungen:**',
            '- Input-Validierung',
            '- Fehlerbehandlung (400, 401, 404, 500)',
            '- Unit-Tests für den neuen Endpoint',
            '',
            'Orientiere dich an bestehenden Endpoints in [PFAD].'
          ].join('\n'),
          tags: ['api', 'endpoint', 'rest', 'backend']
        }
      ]
    },
    {
      id: 'refactoring',
      name: 'Refactoring',
      icon: '♻️',
      templates: [
        {
          id: 'refactor-clean',
          title: 'Code bereinigen',
          description: 'Lesbarkeit und Wartbarkeit verbessern',
          template: [
            'Bitte refactore folgenden Code um Lesbarkeit und Wartbarkeit zu verbessern:',
            '',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            '**Ziele:**',
            '- [ ] Duplizierten Code entfernen (DRY)',
            '- [ ] Lange Funktionen sinnvoll aufteilen',
            '- [ ] Variablen und Funktionen klarer benennen',
            '- [ ] Typisierung verbessern (falls TypeScript)',
            '',
            '**WICHTIG:** Das Verhalten darf sich nicht ändern.',
            'Schreibe danach Tests, die bestätigen, dass alles noch korrekt funktioniert.'
          ].join('\n'),
          tags: ['refactoring', 'clean-code', 'dry', 'lesbarkeit']
        },
        {
          id: 'refactor-modernize',
          title: 'Code modernisieren',
          description: 'Ältere Patterns auf aktuelle Standards bringen',
          template: [
            'Modernisiere folgenden [SPRACHE]-Code auf aktuelle Best Practices:',
            '',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            '**Kontext:**',
            '- Aktuelle Sprach- / Framework-Version: [VERSION]',
            '- Zu verwendende neue Features: [z. B. async/await, optional chaining, etc.]',
            '',
            'Behalte die öffentliche API (Funktionssignaturen / Exports) bei,',
            'wenn andere Module diesen Code verwenden.'
          ].join('\n'),
          tags: ['refactoring', 'modernisierung', 'async', 'typescript']
        }
      ]
    },
    {
      id: 'testing',
      name: 'Tests schreiben',
      icon: '✅',
      templates: [
        {
          id: 'test-unit',
          title: 'Unit-Tests generieren',
          description: 'Vollständige Test-Suite für eine Funktion/Klasse',
          template: [
            'Schreibe umfassende Unit-Tests für folgende Funktion:',
            '',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            '**Test-Framework:** [Jest / Vitest / pytest / etc.]',
            '',
            '**Abzudeckende Fälle:**',
            '- Happy Path (normaler Ablauf)',
            '- Edge Cases (Grenzwerte, leere Eingaben, null/undefined)',
            '- Fehler-Fälle (was passiert bei ungültigen Inputs)',
            '- Asynchrone Fälle (falls zutreffend)',
            '',
            'Orientiere dich am Testing-Pattern aus [BEISPIEL-TEST-DATEI falls vorhanden].'
          ].join('\n'),
          tags: ['tests', 'unit-test', 'jest', 'vitest']
        },
        {
          id: 'test-coverage',
          title: 'Testlücken schließen',
          description: 'Fehlende Tests für bestehenden Code identifizieren',
          template: [
            'Analysiere folgenden Code und identifiziere fehlende Testfälle:',
            '',
            '**Produktionscode:**',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            '**Bestehende Tests:**',
            '```[SPRACHE]',
            '[TESTS HIER EINFÜGEN]',
            '```',
            '',
            'Welche Fälle sind nicht abgedeckt?',
            'Schreibe die fehlenden Tests, priorisiert nach Risiko (Business-Kritikalität).'
          ].join('\n'),
          tags: ['tests', 'coverage', 'lücken', 'qualität']
        }
      ]
    },
    {
      id: 'understanding',
      name: 'Code verstehen',
      icon: '🔍',
      templates: [
        {
          id: 'understand-codebase',
          title: 'Unbekannte Codebase erkunden',
          description: 'Schneller Überblick über ein fremdes Projekt',
          template: [
            'Ich öffne dieses Projekt zum ersten Mal. Erkläre mir:',
            '',
            '1. **Architektur-Überblick:** Wie ist das Projekt aufgebaut? Welche Hauptmodule gibt es?',
            '2. **Einstiegspunkte:** Wo startet die Anwendung? Was sind die wichtigsten Dateien?',
            '3. **Datenfluss:** Wie fließen Daten durch die Anwendung?',
            '4. **Wichtige Patterns:** Welche Design-Patterns werden verwendet?',
            '5. **Lokale Entwicklung:** Was muss ich tun, um das Projekt lokal zu starten?',
            '',
            'Beginne mit der Datei [EINSTIEGSPUNKT z. B. main.ts / app.py] und arbeite dich durch.'
          ].join('\n'),
          tags: ['verstehen', 'onboarding', 'architektur', 'codebase']
        },
        {
          id: 'understand-function',
          title: 'Komplexe Funktion erklären',
          description: 'Detaillierte Erklärung einer unklaren Implementierung',
          template: [
            'Erkläre mir diese Funktion Schritt für Schritt:',
            '',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            'Ich möchte verstehen:',
            '- Was ist der Zweck dieser Funktion?',
            '- Was macht jeder wichtige Abschnitt?',
            '- Gibt es nicht-offensichtliche Tricks oder Optimierungen?',
            '- Wann kann/sollte diese Funktion scheitern?'
          ].join('\n'),
          tags: ['verstehen', 'erklärung', 'funktion', 'lernen']
        }
      ]
    },
    {
      id: 'documentation',
      name: 'Dokumentation',
      icon: '📝',
      templates: [
        {
          id: 'docs-function',
          title: 'Funktion / Modul dokumentieren',
          description: 'JSDoc, Docstring oder Inline-Kommentare generieren',
          template: [
            'Dokumentiere folgende Funktion / folgendes Modul:',
            '',
            '```[SPRACHE]',
            '[CODE HIER EINFÜGEN]',
            '```',
            '',
            '**Format:** [JSDoc / Python Docstring / Rustdoc / etc.]',
            '',
            '**Was dokumentiert werden soll:**',
            '- Zweck und Verantwortung der Funktion',
            '- Alle Parameter mit Typ und Bedeutung',
            '- Rückgabewert',
            '- Mögliche Exceptions / Fehlerszenarien',
            '- Beispiel-Aufruf (optional, wenn komplex)',
            '',
            'Stil: Präzise und technisch, kein Marketing-Sprech.'
          ].join('\n'),
          tags: ['dokumentation', 'jsdoc', 'kommentar', 'typescript']
        },
        {
          id: 'docs-readme',
          title: 'README erstellen / verbessern',
          description: 'Professionelle Projekt-Dokumentation generieren',
          template: [
            'Erstelle / verbessere das README für dieses Projekt:',
            '',
            '**Projektname:** [NAME]',
            '**Kurzbeschreibung:** [WAS MACHT DAS PROJEKT?]',
            '',
            '**Pflichtabschnitte:**',
            '- Kurze Projektbeschreibung (2-3 Sätze)',
            '- Prerequisites / Voraussetzungen',
            '- Installation & Quickstart',
            '- Grundlegende Verwendung mit Code-Beispiel',
            '- Konfiguration (falls nötig)',
            '',
            '**Optionale Abschnitte (nach Bedarf):**',
            '- API-Dokumentation',
            '- Beitragen / Contributing',
            '- Lizenz',
            '',
            'Orientiere dich am Code und an bestehenden Projektdateien.',
            'Ton: technisch, präzise, auf Englisch (außer ich sage anders).'
          ].join('\n'),
          tags: ['dokumentation', 'readme', 'markdown', 'onboarding']
        }
      ]
    },
    {
      id: 'github',
      name: 'GitHub',
      icon: '🐙',
      templates: [
        {
          id: 'github-commit',
          title: 'Commit-Message formulieren',
          description: 'Strukturierte Nachricht nach Conventional Commits',
          template: [
            'Erstelle eine Commit-Message für folgende Änderungen:',
            '',
            '```diff',
            '[GIT DIFF HIER – Ausgabe von: git diff --staged]',
            '```',
            '',
            'Format: Conventional Commits',
            '- Typ: feat / fix / refactor / test / docs / chore / style / perf',
            '- Scope (optional): betroffenes Modul in Klammern',
            '- Kurze, imperativische Beschreibung (max. 72 Zeichen)',
            '- Body (optional): Was & Warum, nicht Wie',
            '',
            'Beispiel: `feat(auth): add JWT refresh token rotation`'
          ].join('\n'),
          tags: ['git', 'commit', 'conventional-commits', 'github']
        },
        {
          id: 'github-pr',
          title: 'PR-Beschreibung erstellen',
          description: 'Vollständige Pull Request Beschreibung',
          template: [
            'Erstelle eine Pull Request Beschreibung für folgenden Branch:',
            '',
            '**Branch:** [BRANCH-NAME]',
            '**Ziel-Branch:** main / develop',
            '',
            'Verwende diese Struktur:',
            '',
            '## Summary',
            '[Was wurde geändert und warum?]',
            '',
            '## Changes',
            '- [Wichtige Änderung 1]',
            '- [Wichtige Änderung 2]',
            '',
            '## Testing',
            '- [ ] Unit Tests vorhanden und grün',
            '- [ ] Manuelle Tests durchgeführt',
            '- [ ] Keine Regressions in bestehenden Features',
            '',
            '## Screenshots',
            '[Falls UI-Änderungen vorhanden]'
          ].join('\n'),
          tags: ['github', 'pr', 'pull-request', 'dokumentation']
        },
        {
          id: 'github-ci-fix',
          title: 'CI/CD-Fehler analysieren',
          description: 'GitHub Actions Logs debuggen',
          template: [
            'Meine GitHub Actions Pipeline schlägt fehl. Bitte analysiere den Fehler:',
            '',
            '```',
            '[CI/CD LOGS HIER EINFÜGEN]',
            '```',
            '',
            '**Workflow-Datei:** .github/workflows/[DATEI].yml',
            '**Fehlgeschlagener Job:** [JOB-NAME]',
            '',
            'Bitte:',
            '1. Erkläre die genaue Fehlerursache',
            '2. Zeige den konkreten Fix (in der YAML oder im Code)',
            '3. Erkläre, wie ich das in Zukunft vermeiden kann'
          ].join('\n'),
          tags: ['github', 'ci-cd', 'actions', 'pipeline']
        }
      ]
    }
  ],

  workflows: {
    master: {
      title: 'Universeller Entwicklungs-Workflow',
      description: 'Der Kernprozess für jedes Projekt — von der Aufgabe bis zum Merge. Gilt für alle Sprachen, Frameworks und Teamgrößen.',
      steps: [
        {
          n: 1,
          title: 'Projekt verstehen',
          content: '<code>/init</code> ausführen: Claude scannt die Codebase und erstellt/aktualisiert CLAUDE.md. Damit hat Claude sofort vollständigen Kontext — keine manuellen Erklärungen nötig. Bei neuem Projekt: CLAUDE.md manuell um Team-Standards ergänzen.'
        },
        {
          n: 2,
          title: 'Aufgabe klären',
          content: 'Ein Prompt-Template wählen (Debugging / Feature / Refactoring). Anforderung präzise beschreiben: Was, Warum, Akzeptanzkriterien. Bei Unklarheiten: erst mit Claude einen Plan erstellen (<code>/plan</code>), dann Freigabe geben.'
        },
        {
          n: 3,
          title: 'Implementieren',
          content: 'Claude iterativ arbeiten lassen. Größere Features in Teilschritte aufteilen und nach jedem reviewen. Referenzen auf ähnliche Patterns geben: <em>"Orientiere dich an src/features/login"</em>. Bei Fehlern im Vorschlag: korrigieren, nicht neu starten.'
        },
        {
          n: 4,
          title: 'Review & Quality Check',
          content: '<code>/review</code> vor jedem Commit ausführen. Bei kritischen Änderungen: <code>/review ultra</code> (Multi-Agenten). Tests generieren oder ergänzen: <code>/test</code>. Kritische Findings direkt fixen lassen: <em>"Fixe alle kritischen Issues aus dem Review."</em>'
        },
        {
          n: 5,
          title: 'GitHub-Push',
          content: '<code>git add</code> → <code>/commit</code> (Conventional Commit Message) → Branch pushen. PR erstellen: <code>/pr</code> generiert Titel und vollständige Beschreibung. Review durch Teammitglieder oder <code>/review ultra</code> als Self-Review vor dem Merge.'
        },
        {
          n: 6,
          title: 'Abschluss & Kontext-Management',
          content: 'Nach dem Merge: <code>/compact</code> wenn die Session weiterläuft (Kontext zusammenfassen ohne Verlust) — oder <code>/clear</code> für einen komplett frischen Start. CLAUDE.md aktualisieren wenn sich Konventionen geändert haben.'
        }
      ]
    },
    sub: [
      {
        id: 'bug-hunting',
        title: 'Bug finden & fixen',
        description: 'Systematisches Debuggen mit Claude als Analyse-Partner',
        steps: [
          {
            n: 1,
            title: 'Fehler dokumentieren',
            content: 'Fehlermeldung, Stack Trace und relevanten Code direkt in den Chat kopieren. Kontext angeben: Wie wird der Fehler reproduziert? Wann trat er zuerst auf?'
          },
          {
            n: 2,
            title: 'Ursache analysieren',
            content: '"Was ist die wahrscheinlichste Ursache?" → Claude analysiert Fehlermeldung, Code-Pfade und Zusammenhänge.'
          },
          {
            n: 3,
            title: 'Fix implementieren',
            content: 'Claude schlägt Fix vor und implementiert ihn. Oder: <code>/fix</code> eingeben wenn der Fehler im aktuellen Kontext sichtbar ist.'
          },
          {
            n: 4,
            title: 'Regressions-Test hinzufügen',
            content: '"Schreibe einen Test, der diesen Bug reproduziert und verhindert, dass er wieder auftritt."'
          },
          {
            n: 5,
            title: 'Root Cause verstehen',
            content: '"Erkläre, warum dieser Bug entstanden ist und wie ich ähnliche Fehler in Zukunft vermeiden kann."'
          }
        ],
        tips: [
          'Nie nur "es funktioniert nicht" – immer konkreten Fehler, erwartetes vs. tatsächliches Verhalten angeben.',
          'Bei schwer reproduzierbaren Bugs: Claude um Diagnose-Logs bitten.',
          'Regressions-Tests sind Pflicht – ein Bug ohne Test tritt wieder auf.'
        ],
        githubIntegration: {
          steps: [
            'Branch mit Issue-Referenz: <code>git checkout -b fix/issue-42-login-crash</code>',
            'GitHub Issue als Kontext übergeben: <code>gh issue view 42</code> → Text an Claude',
            'Claude fügt automatisch <code>Closes #42</code> in Commit und PR ein',
            'Nach Merge: GitHub Issue wird automatisch geschlossen'
          ],
          commands: [
            'git checkout -b fix/issue-42-beschreibung',
            'gh issue view 42',
            '/commit  # Claude fügt Closes #42 ein',
            'git push -u origin HEAD',
            'gh pr create'
          ]
        }
      },
      {
        id: 'feature-development',
        title: 'Feature entwickeln',
        description: 'Von der Anforderung zum getesteten, commitbereiten Code',
        steps: [
          {
            n: 1,
            title: 'Feature-Branch erstellen',
            content: '<code>git checkout -b feat/mein-feature</code>. Naming-Convention: <code>feat/</code>, <code>fix/</code>, <code>refactor/</code>, <code>chore/</code> als Präfix.'
          },
          {
            n: 2,
            title: 'Anforderung beschreiben',
            content: 'Was soll es tun? Welche Akzeptanzkriterien? Gibt es Constraints? Je mehr Kontext, desto besser der Plan.'
          },
          {
            n: 3,
            title: 'Plan freigeben',
            content: '"Bevor du anfängst: Erstelle einen Plan — welche Dateien änderst du und wie?" → Plan reviewen, dann grünes Licht geben.'
          },
          {
            n: 4,
            title: 'Schrittweise implementieren',
            content: 'Größere Features in Teilschritte aufteilen, nach jedem Schritt reviewen. Nicht alles auf einmal.'
          },
          {
            n: 5,
            title: 'Tests schreiben',
            content: '<code>/test</code> ausführen oder explizit Tests für die neue Funktionalität anfordern. Edge Cases nicht vergessen.'
          },
          {
            n: 6,
            title: 'Pre-Commit Review',
            content: '<code>/review</code> vor dem Commit. Für wichtige Features: <code>/review ultra</code>.'
          }
        ],
        tips: [
          'Immer zuerst planen – Implementierung ohne Plan führt zu unnötigen Umwegen.',
          'Referenzen auf ähnliche bestehende Features geben: "Orientiere dich am Pattern in src/features/login".',
          'Kleiner Scope = bessere Qualität. Große Features in Teilschritte aufteilen.'
        ],
        githubIntegration: {
          steps: [
            'Branch mit Issue-Nummer: <code>git checkout -b feat/issue-23-user-dashboard</code>',
            'Draft-PR früh öffnen: <code>gh pr create --draft</code> — ermöglicht frühes Feedback',
            '<code>/pr</code> für vollständige PR-Beschreibung nach der Implementierung',
            'Draft → Ready: <code>gh pr ready</code> wenn Feature abgeschlossen ist'
          ],
          commands: [
            'git checkout -b feat/issue-23-feature-name',
            'gh pr create --draft --title "feat: [Beschreibung]"',
            '/pr  # Vollständige PR-Beschreibung generieren',
            'git push && gh pr ready'
          ]
        }
      },
      {
        id: 'refactoring',
        title: 'Refactoring',
        description: 'Code modernisieren ohne das Verhalten zu ändern',
        steps: [
          {
            n: 1,
            title: 'Problembereiche identifizieren',
            content: '"Welche Teile dieses Moduls sind am schwierigsten zu verstehen und sollten refactored werden?" → Claude priorisiert nach Verbesserungspotenzial.'
          },
          {
            n: 2,
            title: 'Tests als Sicherheitsnetz',
            content: 'Vor dem Refactoring sicherstellen, dass Tests existieren. Wenn nicht: zuerst <code>/test</code> ausführen, dann refactoren.'
          },
          {
            n: 3,
            title: 'Schrittweise vorgehen',
            content: 'Einen Aspekt pro Iteration: erst Umbenennung, dann Extraktion, dann Typisierung. Nie alles auf einmal.'
          },
          {
            n: 4,
            title: 'Tests nach jedem Schritt',
            content: 'Nach jeder Änderung Tests ausführen. Bei Fehlern: <code>/fix</code> oder den Schritt rückgängig machen.'
          },
          {
            n: 5,
            title: 'Review',
            content: '<code>/review</code> ausführen um sicherzustellen, dass keine unbeabsichtigten Verhaltensänderungen eingeführt wurden.'
          }
        ],
        tips: [
          '"Das Verhalten darf sich nicht ändern" explizit in jedem Refactoring-Prompt sagen.',
          'Kleine, atomare Commits pro Refactoring-Schritt erleichtern die spätere Code-Archäologie.',
          'Nie Refactoring und neue Features im selben Branch mischen.'
        ],
        githubIntegration: {
          steps: [
            'Separater Branch: <code>git checkout -b refactor/auth-module</code> — kein Mix mit Features',
            '<code>/pr</code> generiert Beschreibung mit Fokus auf "kein Verhaltensunterschied"',
            'Reviewer-Hinweis im PR: "Nur Struktur geändert, Verhalten identisch, Tests grün"',
            'Nach Merge: Branch löschen mit <code>gh pr merge --delete-branch</code>'
          ],
          commands: [
            'git checkout -b refactor/modul-name',
            '/pr  # Refactoring-Kontext automatisch in Beschreibung',
            'git push -u origin HEAD',
            'gh pr merge --squash --delete-branch'
          ]
        }
      },
      {
        id: 'test-coverage',
        title: 'Testabdeckung erhöhen',
        description: 'Systematisch Testlücken schließen und Coverage verbessern',
        steps: [
          {
            n: 1,
            title: 'Coverage-Report analysieren',
            content: 'Coverage-Report generieren (<code>npm run test:coverage</code> o. ä.). Den Report Claude zeigen: "Welche Bereiche haben die kritischsten Lücken?"'
          },
          {
            n: 2,
            title: 'Prioritäten setzen',
            content: 'Claude nach Risiko-basierter Priorisierung fragen: Welche Funktionen sind business-kritisch aber ungetestet?'
          },
          {
            n: 3,
            title: 'Tests generieren',
            content: '<code>/test</code> für priorisierte Dateien ausführen. Oder explizit: "Schreibe Tests für [Funktion], decke Happy Path und Edge Cases ab."'
          },
          {
            n: 4,
            title: 'Tests reviewen',
            content: 'Generierte Tests reviewen – testen sie wirklich das Verhalten oder nur die Implementierung?'
          }
        ],
        tips: [
          '100% Coverage ist nicht das Ziel – kritische Business-Logik vollständig testen ist wertvoller.',
          'Tests-zuerst-Ansatz: Claude schreibt Tests, dann Implementierung – oft qualitativ besser.',
          'Property-based Tests für Funktionen mit vielen Eingabevarianten anfragen.'
        ],
        githubIntegration: {
          steps: [
            'Branch: <code>git checkout -b test/increase-auth-coverage</code>',
            'PR-Titel: <code>"test: Testabdeckung für [Modul] von 45% auf 80% erhöht"</code>',
            'Coverage-Schwelle in CI definieren (z. B. 80% required) — verhindert Rückschritte',
            'GitHub Actions Coverage-Report als PR-Kommentar ausgeben lassen'
          ],
          commands: [
            'npm run test:coverage',
            'git checkout -b test/increase-modul-coverage',
            'gh pr create --title "test: Testabdeckung für [Modul] erhöhen"'
          ]
        }
      },
      {
        id: 'release-prep',
        title: 'Release vorbereiten',
        description: 'Von der letzten Änderung zum versionierten GitHub-Release',
        steps: [
          {
            n: 1,
            title: 'Release-Branch erstellen',
            content: '<code>git checkout -b release/v1.2.0</code>. Enthält nur release-bezogene Änderungen: Version-Bumps, Changelog, letzte Bugfixes.'
          },
          {
            n: 2,
            title: 'Changelog generieren',
            content: '<code>git log v1.1.0..HEAD --format="%s (%h)"</code> → Output an Claude: "Erstelle Release Notes für v1.2.0 aus diesen Commits. Struktur: Features, Bug Fixes, Breaking Changes."'
          },
          {
            n: 3,
            title: 'Finaler Review',
            content: '<code>/review ultra</code> für einen letzten Multi-Agenten-Check aller Änderungen seit dem letzten Release.'
          },
          {
            n: 4,
            title: 'Version taggen & releasen',
            content: '<code>git tag v1.2.0 && git push --tags</code>. GitHub Release Draft: <code>gh release create v1.2.0 --draft</code> → Notes einfügen → Veröffentlichen.'
          }
        ],
        tips: [
          'Conventional Commits (feat:, fix:, etc.) ermöglichen automatische Changelog-Kategorisierung.',
          '<code>gh release create --generate-notes</code> erstellt automatisch Notes aus PRs.',
          'Bei Breaking Changes immer einen Migrations-Guide mit generieren lassen.'
        ],
        githubIntegration: {
          steps: [
            'Release-Branch: <code>git checkout -b release/v1.2.0</code> — kein neues Feature-Development hier',
            '<code>git log v1.1.0..HEAD --format="%s (%h)"</code> → Release Notes generieren lassen',
            'GitHub Release Draft: <code>gh release create v1.2.0 --draft --generate-notes</code>',
            'Nach Approval: <code>gh release edit v1.2.0 --draft=false</code> → Release live'
          ],
          commands: [
            'git checkout -b release/v1.2.0',
            'git log v1.1.0..HEAD --format="%s (%h)"',
            'git tag v1.2.0 && git push --tags',
            'gh release create v1.2.0 --draft --generate-notes',
            'gh release edit v1.2.0 --draft=false'
          ]
        }
      }
    ]
  },

  tokens: [
    {
      id: 'context-window',
      title: 'Context-Window verstehen',
      icon: '🧠',
      description: 'Was das Kontext-Fenster ist und wie es sich im Laufe einer Session füllt',
      items: [
        { label: 'Was ist das Context-Window?', text: 'Jedes Large Language Model kann nur eine begrenzte Menge Text gleichzeitig "sehen" und verarbeiten. Dieses Fenster umfasst: deine gesamte Gesprächshistorie, alle Dateiinhalte die Claude gelesen hat, den System-Prompt und alle Tool-Outputs.' },
        { label: 'Was verbraucht Token?', text: '① Deine Nachrichten und Claudes Antworten · ② Dateiinhalte (jede geöffnete Datei zählt vollständig) · ③ Tool-Outputs (z. B. Ausgaben von Terminal-Befehlen) · ④ Der System-Prompt von Claude Code · ⑤ CLAUDE.md und Memory-Einträge' },
        { label: 'Warnsignale', text: 'Claude beginnt Details zu vergessen oder widerspricht sich selbst · Claude "verliert" Kontext aus frühen Nachrichten · Antworten werden kürzer oder weniger präzise · Claude fragt nach etwas, das er bereits weiß' },
        { label: 'Wann komprimiert Claude automatisch?', text: 'Claude Code komprimiert den Kontext automatisch wenn das Limit sich nähert. Dabei wird die Gesprächshistorie zusammengefasst, aber wichtige Fakten bleiben erhalten. Das passiert transparent im Hintergrund.' }
      ]
    },
    {
      id: 'compact-vs-clear',
      title: '/compact vs. /clear',
      icon: '🔄',
      description: 'Wann welches Kommando, und welche Auswirkungen hat die Wahl',
      table: [
        { aspect: 'Was passiert', compact: 'Gesprächsverlauf wird zusammengefasst – wichtige Fakten bleiben erhalten', clear: 'Gesamter Verlauf wird gelöscht – kompletter Neustart' },
        { aspect: 'Kontextverlust', compact: 'Minimal – Claude "erinnert" sich an das Wesentliche', clear: 'Vollständig – Claude weiß nichts mehr aus der Session' },
        { aspect: 'Wann ideal', compact: 'Mitten in einer langen Session, wenn noch Arbeit aussteht', clear: 'Task ist abgeschlossen und ein neuer, anderer Task beginnt' },
        { aspect: 'Geschwindigkeit', compact: 'Kurze Verzögerung während der Zusammenfassung erstellt wird', clear: 'Sofort' },
        { aspect: 'CLAUDE.md', compact: 'Bleibt geladen', clear: 'Wird beim nächsten Prompt neu geladen' }
      ],
      tip: 'Faustregel: Noch im selben Thema? → /compact. Neues Thema? → /clear. Oder gar nichts tun und Claude die automatische Komprimierung handhaben lassen.'
    },
    {
      id: 'prompt-efficiency',
      title: 'Prompt-Effizienz-Tipps',
      icon: '⚡',
      description: 'Wie man Token spart ohne an Ergebnisqualität zu verlieren',
      items: [
        { label: '✅ Präzise statt ausführlich', text: 'Schlecht: "Könntest du mir bitte dabei helfen, einen Fehler zu finden der irgendwo in meinem Code aufgetreten ist?" · Besser: "TypeError in src/auth.ts:42 — erwartet string, bekommt undefined. Fix?"' },
        { label: '✅ Dateipfade statt Vollinhalte', text: 'Schlecht: [500 Zeilen Code in den Chat kopieren] · Besser: "Sieh dir src/components/UserForm.tsx an." → Claude liest die Datei selbst und nur was nötig ist.' },
        { label: '✅ Nur relevanten Kontext geben', text: 'Wenn du einen Bug in einer Funktion fixst, braucht Claude nicht die gesamte Datei. Selektion in VS Code markieren → Claude sieht nur den markierten Code.' },
        { label: '✅ Aufgaben klar abgrenzen', text: 'Nicht: "Fixe den Bug und refactore danach gleich noch das Modul und schreib auch Tests." · Stattdessen: Einen Task pro Session, nach Abschluss /compact oder /clear.' },
        { label: '❌ Unnötige Höflichkeiten', text: '"Bitte sei so nett und..." kostet Token ohne Qualitätsvorteil. Direkter Befehlsstil spart Token und ist genauso wirksam.' },
        { label: '❌ Vorherige Fehler wiederholen', text: 'Wenn Claude einen Fehler macht: nicht den vollständigen fehlerhaften Code nochmal einfügen. Nur die Korrektur oder den spezifischen Hinweis geben.' }
      ]
    },
    {
      id: 'claude-md-token-saver',
      title: 'CLAUDE.md als Token-Sparwerkzeug',
      icon: '📄',
      description: 'Einmalige Investition, die dauerhaft Token spart',
      items: [
        { label: 'Das Prinzip', text: 'Jedes Mal wenn du Claude erklärst "wir nutzen React 18, TypeScript strict mode, und unsere API ist unter /api/v2", verbrauchst du Tokens. Mit einer guten CLAUDE.md muss Claude Code diese Infos nur einmal lesen — und hat sie dann dauerhaft.' },
        { label: 'Was rein soll', text: 'Projektbeschreibung und Ziel · Technologie-Stack und Versionen · Coding-Konventionen (Naming, Formatierung) · Build- und Test-Befehle · Wichtige Architektur-Entscheidungen und "Warum" · Deployment-Prozess · Häufige Fallstricke des Projekts' },
        { label: 'Was NICHT rein soll', text: 'Dinge die sich aus dem Code selbst ergeben · Sehr spezifische Implementierungsdetails · Temporäre Infos die sich oft ändern · Duplikate von Dingen die in README stehen' },
        { label: 'Maintenance', text: 'CLAUDE.md aktualisieren wenn: neue Abhängigkeiten hinzukommen, sich Konventionen ändern, neue Architektur-Entscheidungen getroffen werden. Faustregel: wenn du Claude zum dritten Mal dasselbe erklärst, gehört es in CLAUDE.md.' }
      ]
    }
  ],

  vscode: [
    {
      id: 'why-vscode',
      title: 'Warum die VS Code Extension?',
      icon: '🚀',
      description: 'Spezifische Vorteile gegenüber der Web- oder CLI-Version von Claude',
      items: [
        { label: 'Direkter Dateizugriff', text: 'Claude sieht dein Dateisystem. Statt Code in den Chat zu kopieren, sagst du einfach "Lies src/auth/middleware.ts" — Claude liest die Datei selbst. Kein copy-paste, kein manuelles Aktualisieren wenn sich der Code ändert.' },
        { label: 'Terminal im selben Kontext', text: 'Claude kann Befehle direkt im integrierten VS Code Terminal ausführen. Der Output fließt automatisch in die Konversation. Kein Wechsel zwischen Terminal und Chat nötig.' },
        { label: 'Diff-Ansicht im Editor', text: 'Wenn Claude Code ändert, siehst du den Diff direkt im VS Code Editor mit Syntax-Highlighting. Du kannst Änderungen einzeln akzeptieren oder ablehnen — genau wie bei einem Code-Review.' },
        { label: 'IDE-Kontext automatisch', text: 'Claude weiß in welcher Datei du gerade arbeitest, was du markiert hast, und welche Fehler im Problems-Panel stehen — ohne dass du es erklären musst.' }
      ]
    },
    {
      id: 'files-selection',
      title: 'Dateien & Selektion gezielt nutzen',
      icon: '📂',
      description: 'Wie VS Code automatisch den richtigen Kontext an Claude weitergibt',
      items: [
        { label: 'Datei öffnen = Kontext geben', text: 'Wenn du eine Datei im Editor öffnest und mit Claude interagierst, weiß Claude welche Datei aktiv ist. Du musst nur sagen "erkläre diese Datei" — ohne Pfad oder Inhalt anzugeben.' },
        { label: 'Selektion markieren', text: 'Code in VS Code markieren → Claude sieht nur den markierten Ausschnitt. Ideal wenn du eine spezifische Funktion erklären, reviewen oder refactoren lassen willst, ohne den Rest der Datei mitzuschicken. Spart Token!' },
        { label: 'Mehrere Dateien referenzieren', text: '"Vergleiche die Implementierung in src/auth/login.ts und src/auth/register.ts" — Claude liest beide Dateien selbst.' },
        { label: 'Automatische Datei-Updates', text: 'Wenn Claude eine Datei editiert und du danach "schau nochmal drauf" sagst, liest Claude automatisch die aktualisierte Version — kein Neustart der Session nötig.' }
      ]
    },
    {
      id: 'terminal-integration',
      title: 'Terminal-Integration',
      icon: '⚡',
      description: 'Commands ausführen lassen und Output direkt verarbeiten',
      items: [
        { label: 'Commands direkt ausführen', text: 'Statt "Führe npm run test aus und zeig mir den Output" sagst du nur "Führe die Tests aus". Claude öffnet das Terminal, führt den Befehl aus, liest den Output und antwortet direkt darauf.' },
        { label: 'Fehler automatisch debuggen', text: 'Wenn ein Command fehlschlägt, sieht Claude den Error-Output sofort. Kein Kopieren nötig: "Fix den Fehler aus dem letzten Test-Run" funktioniert direkt.' },
        { label: 'Build-Pipelines', text: 'npm install, Build starten, Tests ausführen, Coverage-Report generieren — Claude kann eine Sequenz von Befehlen ausführen und erst nach Abschluss antworten.' },
        { label: 'Git-Operationen', text: 'git status, git log, git diff — Claude führt diese direkt aus und nutzt den Output für Commit-Messages, PRs oder Review-Entscheidungen.' }
      ]
    },
    {
      id: 'vscode-settings',
      title: 'Nützliche VS Code Settings',
      icon: '⚙️',
      description: 'Einstellungen die das Zusammenspiel mit Claude Code verbessern',
      items: [
        { label: 'Format on Save', text: '"editor.formatOnSave": true — Code wird automatisch formatiert wenn Claude Änderungen speichert. Claude muss sich nicht um Formatierung kümmern und du siehst immer sauberen Code.' },
        { label: 'Copilot & Claude gemeinsam', text: 'GitHub Copilot und Claude Code laufen parallel. Copilot für schnelle Inline-Completion, Claude für komplexe Aufgaben, Erklärungen und Reviews. Kein Konflikt, unterschiedliche Stärken.' },
        { label: 'Empfohlene Extensions', text: 'GitLens (Git-History direkt im Editor), Error Lens (Fehler inline anzeigen — gut für Claude), Thunder Client (API-Tests direkt in VS Code).' },
        { label: 'Claude Code Einstellungen', text: '/config öffnet die Claude Code Einstellungen direkt in VS Code. Dort: Permissions dauerhaft genehmigen, Hooks konfigurieren, Modell auswählen.' }
      ]
    },
    {
      id: 'keyboard-shortcuts-vscode',
      title: 'Tastenkürzel im VS Code Kontext',
      icon: '⌨️',
      description: 'Die nützlichsten Shortcuts für effizientes Arbeiten mit Claude in VS Code',
      items: [
        { label: 'Ctrl+Enter / Cmd+Enter', text: 'Prompt absenden — funktioniert auch mit mehrzeiligem Text im Input-Feld. Kein Klicken auf den Send-Button nötig.' },
        { label: 'Escape', text: 'Laufende Antwort abbrechen. Nützlich wenn Claude in die falsche Richtung geht oder du den Prompt korrigieren willst.' },
        { label: '↑ / ↓ Pfeiltasten', text: 'Prompt-Verlauf durchblättern — wie in einem Terminal. Letzten Prompt wiederholen oder leicht abgewandelt nochmal absenden.' },
        { label: 'Ctrl+L / Cmd+L', text: 'Entspricht /clear — Session zurücksetzen ohne den Befehl tippen zu müssen.' },
        { label: 'Strg+Shift+P → "Claude"', text: 'VS Code Command Palette zeigt alle Claude Code Extension Befehle — nützlich um Shortcuts zu finden oder selten genutzte Funktionen zu starten.' }
      ]
    }
  ],

  skills: [
    {
      id: 'skill-init',
      name: '/init',
      icon: '📋',
      shortDesc: 'CLAUDE.md automatisch generieren',
      description: 'Analysiert die gesamte Codebase und generiert eine CLAUDE.md mit Projektstruktur, Build-Befehlen, Testbefehlen und Konventionen. Gibt Claude in allen zukünftigen Sessions sofortigen Kontext über das Projekt – ohne manuelle Erklärungen.',
      usage: '/init',
      whenToUse: 'Am Anfang jedes neuen Projekts oder wenn man ein bestehendes Projekt mit Claude übernimmt. Auch sinnvoll nach größeren Refactorings oder wenn das Team neue Konventionen eingeführt hat.',
      projectTypes: ['Neues Projekt', 'Bestehendes Projekt übernehmen', 'Team-Onboarding', 'Monorepos'],
      steps: [
        { n: 1, title: '/init ausführen', content: 'Einfach /init eingeben – Claude scannt die Codebase, liest package.json, Configs, README und wichtige Quelldateien automatisch.' },
        { n: 2, title: 'Generierte CLAUDE.md prüfen', content: 'Claude erstellt eine CLAUDE.md im Root-Verzeichnis. Sie enthält Projektbeschreibung, Tech-Stack, Build- und Test-Befehle und die wichtigste Dateistruktur.' },
        { n: 3, title: 'Manuell ergänzen', content: 'Team-spezifische Konventionen, Architektur-Entscheidungen ("Warum haben wir X gewählt?") und Deployment-Prozesse hinzufügen – das kann Claude nicht aus dem Code ableiten.' },
        { n: 4, title: 'Versionieren', content: 'CLAUDE.md in Git einchecken. Alle Teammitglieder profitieren davon, Claude liest sie bei jedem Projekt-Start automatisch.' }
      ],
      tips: [
        'Nach dem Erstellen manuell erweitern: Team-Standards, häufige Fallstricke, Architektur-Entscheidungen.',
        'CLAUDE.md regelmäßig aktualisieren wenn sich Konventionen oder Tech-Stack ändern.',
        'In Monorepos kann jedes Unterverzeichnis eine eigene CLAUDE.md haben.'
      ],
      example: '/init\n\n→ Claude erstellt CLAUDE.md:\n# Mein Projekt\nNode.js + TypeScript + React\n\n## Build\nnpm run build\n\n## Test\nnpm test\n\n## Konventionen\n- Zustand statt Redux\n- Conventional Commits\n- Jest + RTL für Tests'
    },
    {
      id: 'skill-review',
      name: '/review',
      icon: '🔍',
      shortDesc: 'Pull Request von GitHub reviewen',
      description: 'Reviewed einen GitHub Pull Request vollständig: Liest PR-Titel, Beschreibung, Diff und alle Kommentare. Analysiert Code-Qualität, Bugs, Security-Issues und Architektur-Entscheidungen. Gibt ein priorisiertes Review mit konkreten Verbesserungsvorschlägen zurück.',
      usage: '/review\n/review ultra        # tiefgehender Multi-Agenten-Review\n/review ultra <PR#>  # für spezifische PR-Nummer\n/review --comment    # Findings als GitHub-Kommentare posten',
      whenToUse: 'Vor dem Mergen eines eigenen PRs als Self-Review. Als Vorbereitung für ein manuelles Review eines Teamkollegen-PRs. Bei kritischen Änderungen vor dem Deployment.',
      projectTypes: ['Alle Projekte mit GitHub', 'Team-Projekte', 'Open Source'],
      steps: [
        { n: 1, title: 'Auf Feature-Branch sein', content: 'Sicherstellen, dass man auf dem Branch ist, der reviewt werden soll. Der Branch muss gepusht sein.' },
        { n: 2, title: '/review ausführen', content: '/review für einen schnellen Check. /review ultra für einen tiefen Multi-Agenten-Review (gründlicher, dauert länger).' },
        { n: 3, title: 'Findings abarbeiten', content: 'Claude gibt priorisiertes Feedback: Kritisch → Wichtig → Minor. Kritische Issues sofort beheben, bevor der PR gemergt wird.' },
        { n: 4, title: 'Fixes automatisch anwenden', content: '"Fixe alle kritischen Issues aus dem Review" – Claude kann die meisten Findings direkt umsetzen.' }
      ],
      tips: [
        '/review ultra --comment postet Findings direkt als GitHub PR-Kommentare.',
        '/review ultra --fix wendet alle automatisch behebbaren Issues direkt an.',
        'Für sicherheitsrelevante Änderungen immer /review ultra verwenden.'
      ],
      example: '/review ultra\n\n→ Priorisiertes Feedback:\n\n🔴 KRITISCH (2)\n- auth/login.ts:45: SQL Injection – Parameter direkt in Query\n- api/user.ts:88: Kein Rate-Limiting auf /register\n\n🟡 WICHTIG (3)\n- utils/crypto.ts: MD5 für Passwort-Hashing (unsicher)\n\n🟢 MINOR (5)\n- Inkonsistente Variablennamen'
    },
    {
      id: 'skill-code-review',
      name: '/code-review',
      icon: '🔬',
      shortDesc: 'Lokale Änderungen auf Fehler und Qualität prüfen',
      description: 'Reviewt alle lokal geänderten Dateien (staged + unstaged). Analysiert Bugs, Performance-Probleme, Security-Issues und Code-Qualität. Mit --fix werden behebbare Issues direkt angewendet. Unterschied zu /review: prüft lokale Änderungen, kein GitHub-PR nötig.',
      usage: '/code-review\n/code-review low      # nur kritische Findings\n/code-review high     # gründlicher Review\n/code-review ultra    # tiefster Multi-Agenten-Review\n/code-review --fix    # Findings direkt beheben\n/code-review --comment # als PR-Kommentare posten',
      whenToUse: 'Vor jedem Commit als Qualitätscheck. Bei sicherheitsrelevantem Code (Auth, API-Keys, SQL-Queries) vor dem Push. Als letzter Schritt vor dem PR-Erstellen.',
      projectTypes: ['Alle Projekte', 'Sicherheitskritischer Code', 'CI/CD Integration'],
      steps: [
        { n: 1, title: 'Änderungen machen', content: 'Dateien bearbeiten wie gewohnt. /code-review prüft alle lokalen Änderungen – staged und unstaged.' },
        { n: 2, title: 'Review starten', content: '/code-review für schnellen Check. /code-review ultra für gründliche Analyse kritischer Änderungen.' },
        { n: 3, title: 'Findings einordnen', content: 'Kritische Findings sofort adressieren. Minor-Findings können in einem separaten Cleanup-Commit erledigt werden.' },
        { n: 4, title: 'Auto-fix nutzen', content: '/code-review --fix wendet alle automatisch behebbaren Verbesserungen direkt auf den Code an.' }
      ],
      tips: [
        'In der CI/CD-Pipeline automatisch für jeden PR ausführen.',
        'Mit /code-review ultra --fix: Findings analysieren UND direkt beheben in einem Schritt.',
        'Unterschied zu /simplify: /code-review sucht Bugs, /simplify verbessert Qualität/Lesbarkeit.'
      ],
      example: '/code-review high\n\n→ Findings:\n\n🔴 src/api/users.ts:34\n   Unbehandelte Exception bei fehlendem User.\n   Fix: HTTP 404 zurückgeben statt 500 crash.\n\n🟡 src/utils/format.ts:12\n   Array.forEach() in Schleife → O(n²).\n   Fix: Map-Lookup oder Set verwenden.'
    },
    {
      id: 'skill-security-review',
      name: '/security-review',
      icon: '🔒',
      shortDesc: 'Sicherheits-Audit der Branch-Änderungen',
      description: 'Führt einen umfassenden Sicherheits-Review aller Änderungen auf dem aktuellen Branch durch. Prüft auf OWASP Top 10, Injection-Vulnerabilities, Auth-Schwächen, unsichere Kryptographie, Datenlecks und weitere Security-Anti-Patterns.',
      usage: '/security-review',
      whenToUse: 'Vor Releases oder Deploys von sicherheitsrelevantem Code. Bei Änderungen an Auth, Passwort-Handling, SQL-Queries oder externen API-Integrationen. Als Pflicht-Schritt in der CI/CD-Pipeline für sensitive Bereiche.',
      projectTypes: ['Web-Anwendungen', 'APIs', 'Auth-Systeme', 'Fintech / Healthtech'],
      steps: [
        { n: 1, title: 'Auf dem richtigen Branch sein', content: 'Der Security-Review analysiert alle Änderungen auf dem aktuellen Branch seit main/develop.' },
        { n: 2, title: '/security-review ausführen', content: 'Tiefer Scan auf: SQL Injection, XSS, CSRF, unsichere Deserialisierung, fehlende Auth-Checks, exponierte Secrets.' },
        { n: 3, title: 'Kritische Findings priorisieren', content: 'Rote Findings müssen VOR dem Merge behoben werden. Gelbe Findings sollten im nächsten Sprint adressiert werden.' },
        { n: 4, title: 'Fixes bestätigen', content: 'Nach dem Fix erneut /security-review ausführen um sicherzustellen, dass die Vulnerability wirklich behoben ist.' }
      ],
      tips: [
        'Nie Secrets, Tokens oder Passwörter direkt im Code – immer Umgebungsvariablen.',
        'Auch "kleine" Änderungen in Auth-Code können große Sicherheits-Auswirkungen haben.',
        'Regelmäßig die gesamte Codebase reviewen, nicht nur aktuelle Änderungen.'
      ],
      example: '/security-review\n\n→ Security-Findings:\n\n🔴 KRITISCH\n  auth/middleware.ts:23\n  JWT Secret nicht validiert – leere Secrets möglich.\n\n🔴 KRITISCH\n  api/upload.ts:45\n  Path Traversal: Dateiname nicht sanitiert.\n\n🟡 HOCH\n  db/queries.ts:67\n  Template Literal in SQL-Query – Injection möglich.'
    },
    {
      id: 'skill-run',
      name: '/run',
      icon: '▶️',
      shortDesc: 'App starten und live beobachten',
      description: 'Startet die Anwendung in der richtigen Umgebung und beobachtet das Verhalten live. Erkennt automatisch den Projekttyp (Node.js, Python, React, etc.) und wählt den passenden Start-Befehl. Ideal um Änderungen sofort in der echten App zu prüfen.',
      usage: '/run',
      whenToUse: 'Nach einer Implementierung um zu prüfen ob Änderungen in der echten App funktionieren. Wenn Tests grün sind aber du trotzdem das Live-Verhalten sehen möchtest. Bei Frontend-Änderungen als Pflicht vor dem Commit.',
      projectTypes: ['Web-Apps (Frontend)', 'Node.js Server', 'Python Apps', 'CLI-Tools'],
      steps: [
        { n: 1, title: '/run eingeben', content: 'Claude erkennt das Projekt aus CLAUDE.md oder package.json/pyproject.toml und wählt automatisch den richtigen Start-Befehl.' },
        { n: 2, title: 'App beobachten', content: 'Claude startet die App und überwacht den Output. Fehler werden direkt in den Chat geleitet.' },
        { n: 3, title: 'Feature testen', content: 'Beschreibe was getestet werden soll: "Teste den Login-Flow" → Claude navigiert die App und berichtet Ergebnisse.' },
        { n: 4, title: 'Direkte Iteration', content: 'Probleme sind sofort sichtbar. Claude kann Fixes direkt vornehmen und die App neu starten.' }
      ],
      tips: [
        'Besonders wertvoll für UI-Änderungen – Tests prüfen Logik, /run prüft das echte Verhalten.',
        'Claude sucht nach vorhandenen Projekt-Skills (Run-Scripts in CLAUDE.md) bevor es generische Muster nutzt.',
        'Für Browser-Apps: Claude macht einen Screenshot und beschreibt was sichtbar ist.'
      ],
      example: '/run\n\n→ Erkannt: React + Vite Projekt\n→ Ausführen: npm run dev\n→ App läuft auf localhost:5173\n→ Screenshot erstellt\n\n"Dashboard-Tab ist sichtbar. Beim Klick auf\n\'Bericht erstellen\' erscheint ein leerer Modal\n– der Submit-Button fehlt."'
    },
    {
      id: 'skill-verify',
      name: '/verify',
      icon: '✅',
      shortDesc: 'Code-Änderung tatsächlich verifizieren',
      description: 'Verifiziert, dass eine implementierte Änderung das tut was sie soll – nicht nur dass Tests grün sind, sondern durch echtes Ausführen der Anwendung. Claude beobachtet das Verhalten und meldet ob die Änderung korrekt funktioniert.',
      usage: '/verify',
      whenToUse: 'Nach dem Implementieren eines Fixes oder Features als letzter Sanity-Check. Vor dem PR-Erstellen. Nach einem /code-review --fix um zu bestätigen, dass die Fixes korrekt sind.',
      projectTypes: ['Alle Projekte mit laufender App'],
      steps: [
        { n: 1, title: 'Änderung implementieren', content: 'Bug-Fix, Feature oder Refactoring durchführen.' },
        { n: 2, title: '/verify eingeben', content: 'Claude startet die App (wie /run) und prüft gezielt, ob die implementierte Änderung wie erwartet funktioniert.' },
        { n: 3, title: 'Verifikations-Ergebnis', content: 'Claude berichtet: "Funktioniert" oder "Noch nicht korrekt – folgendes Problem besteht noch: [...]".' },
        { n: 4, title: 'Iterieren bis korrekt', content: 'Bei Problemen: Fix → /verify → Fix → /verify bis alles grün ist.' }
      ],
      tips: [
        'Unterschied zu /run: /verify prüft spezifisch die aktuelle Änderung, /run startet nur die App.',
        '"Tests grün" bedeutet nicht "Feature funktioniert" – /verify ist der echte Praxis-Check.',
        'Besonders wichtig für Bug-Fixes: stellt sicher dass der Bug wirklich behoben ist.'
      ],
      example: '/verify\n\n→ Zu verifizieren: Fix für Login-Redirect bei Session-Ablauf\n\n→ Claude startet App, simuliert abgelaufene Session,\n   prüft Redirect-Verhalten\n\n"Redirect auf /login funktioniert jetzt korrekt.\nDie frühere Endlosschleife tritt nicht mehr auf."'
    },
    {
      id: 'skill-simplify',
      name: '/simplify',
      icon: '✂️',
      shortDesc: 'Geänderten Code vereinfachen',
      description: 'Reviewt den geänderten Code ausschließlich auf Vereinfachungs-Möglichkeiten: Duplikat-Entfernung, bessere Abstraktion, effizientere Algorithmen, klarere Benennung. Sucht keine Bugs (dafür /code-review), sondern verbessert Qualität und Lesbarkeit.',
      usage: '/simplify',
      whenToUse: 'Nach einer Implementierung wenn der Code funktioniert aber noch aufgeräumt werden soll. Als "Qualitäts-Pass" vor dem Commit. Wenn /code-review keine Bugs mehr meldet.',
      projectTypes: ['Alle Projekte'],
      steps: [
        { n: 1, title: 'Erst implementieren', content: 'Erst die Funktionalität korrekt implementieren, dann vereinfachen. Premature Optimization vermeiden.' },
        { n: 2, title: '/simplify ausführen', content: 'Claude analysiert auf: Duplizierungen (DRY), zu lange Funktionen, umständliche Patterns, unnötige Komplexität.' },
        { n: 3, title: 'Vorschläge reviewen', content: 'Claude schlägt Vereinfachungen vor und erklärt warum. Vorschläge ablehnen die das Verhalten ändern würden.' },
        { n: 4, title: 'Vereinfachungen anwenden', content: '"Wende alle Vereinfachungen an" → Claude refactored den Code sicher.' }
      ],
      tips: [
        '/simplify verändert nur Struktur, nie Verhalten. Dennoch Tests danach ausführen.',
        'Ideale Reihenfolge: erst /code-review (Bugs finden), dann /simplify (Qualität verbessern).',
        'Nicht für Bugs gedacht – dafür /code-review verwenden.'
      ],
      example: '/simplify\n\n→ Vereinfachungs-Möglichkeiten:\n\nDuplizierter Code:\n  src/utils/format.ts:12 und src/utils/display.ts:34\n  Identische formatCurrency()-Logik → Extraktion\n\nRedundante Bedingung:\n  if (x === null || x === undefined) → if (x == null)\n\nUnnötige Schleife:\n  forEach() für einfaches Mapping → map()'
    },
    {
      id: 'skill-update-config',
      name: '/update-config',
      icon: '⚙️',
      shortDesc: 'Claude Code Einstellungen konfigurieren',
      description: 'Konfiguriert die Claude Code Einstellungen in settings.json. Richtet Hooks ein (automatische Aktionen bei Tool-Calls), verwaltet Permissions (dauerhaft erlaubte Befehle), setzt Umgebungsvariablen. Ersetzt das manuelle Bearbeiten von settings.json.',
      usage: '/update-config',
      whenToUse: 'Wenn automatische Aktionen benötigt werden ("nach jedem Datei-Schreibvorgang lint ausführen"). Wenn Permission-Dialoge für häufige Befehle abgeschaltet werden sollen. Wenn Hooks, Modelle oder Umgebungsvariablen konfiguriert werden müssen.',
      projectTypes: ['Alle Projekte', 'CI/CD Integration', 'Team-Setups'],
      steps: [
        { n: 1, title: 'Anforderung beschreiben', content: 'Beschreibe was automatisiert werden soll: "Nach jedem Datei-Schreibvorgang soll automatisch eslint ausgeführt werden."' },
        { n: 2, title: '/update-config ausführen', content: 'Claude öffnet settings.json, erklärt die geplante Änderung und wartet auf Bestätigung.' },
        { n: 3, title: 'Konfiguration testen', content: 'Führe eine Aktion durch die den Hook triggern soll und bestätige dass es wie erwartet funktioniert.' },
        { n: 4, title: 'Für Team freigeben', content: 'Projekt-spezifische .claude/settings.json in Git einchecken sodass alle Teammitglieder dieselbe Konfiguration nutzen.' }
      ],
      tips: [
        'Hooks können Tests, Linting, Formatierung oder beliebige Shell-Befehle automatisch auslösen.',
        'User-Settings (~/.claude/settings.json) gelten global, Projekt-Settings (.claude/settings.json) nur lokal.',
        '"From now on when X do Y" – solche dauerhaften Verhaltensänderungen MÜSSEN über /update-config konfiguriert werden, nicht über Memory.'
      ],
      example: '/update-config\n\nAnforderung: "Führe nach jedem Schreibvorgang eslint aus"\n\n→ Claude fügt PostToolUse-Hook hinzu:\n{\n  "hooks": {\n    "PostToolUse": [{\n      "matcher": "Write|Edit",\n      "hooks": [{\n        "type": "command",\n        "command": "npx eslint --fix $CLAUDE_TOOL_OUTPUT_FILE"\n      }]\n    }]\n  }\n}'
    },
    {
      id: 'skill-keybindings',
      name: '/keybindings-help',
      icon: '⌨️',
      shortDesc: 'Tastenkürzel anpassen',
      description: 'Hilft beim Konfigurieren von Claude Code Tastenkürzel in ~/.claude/keybindings.json. Erklärt verfügbare Aktionen, hilft beim Erstellen von Chord-Bindings (Mehrfach-Tastensequenzen) und zeigt wie bestehende Shortcuts überschrieben werden.',
      usage: '/keybindings-help',
      whenToUse: 'Wenn der Standard-Shortcut nicht zur eigenen Arbeitsweise passt. Wenn Keybindings mit anderen Tools (Copilot, IDE) kollidieren. Wenn Chord-Shortcuts gewünscht werden.',
      projectTypes: ['Personal Setup', 'Alle Projekte'],
      steps: [
        { n: 1, title: 'Wunsch beschreiben', content: '"Ich möchte Ctrl+Shift+R für /review belegen" oder "Zeige alle konfigurierbaren Shortcuts."' },
        { n: 2, title: '/keybindings-help ausführen', content: 'Claude öffnet ~/.claude/keybindings.json, zeigt die aktuelle Konfiguration und erklärt die Syntax.' },
        { n: 3, title: 'Anpassung vornehmen', content: 'Claude fügt den Shortcut ein. Chord-Bindings (zwei Tasten hintereinander) sind ebenfalls möglich.' },
        { n: 4, title: 'Extension neu laden', content: 'Keybindings werden beim Reload aktiv: Strg+Shift+P → "Reload Window".' }
      ],
      tips: [
        'Chord-Bindings (Ctrl+K dann N) sind praktisch für seltenere Aktionen ohne Konflikte.',
        'Keybindings gelten global für alle Projekte.',
        'Konflikt mit VS Code prüfen: Strg+K ist in VS Code bereits belegt (Befehlsketten).'
      ],
      example: '/keybindings-help\n\n"Binde /review auf Ctrl+Shift+R"\n\n→ Claude editiert ~/.claude/keybindings.json:\n[\n  {\n    "key": "ctrl+shift+r",\n    "command": "claude.sendMessage",\n    "args": { "text": "/review" }\n  }\n]'
    },
    {
      id: 'skill-fewer-prompts',
      name: '/fewer-permission-prompts',
      icon: '🚀',
      shortDesc: 'Bestätigungs-Dialoge reduzieren',
      description: 'Analysiert die Transcript-Historie und identifiziert Befehle die häufig manuell bestätigt werden müssen. Erstellt eine priorisierte Allowlist in .claude/settings.json sodass diese Befehle künftig automatisch ausgeführt werden.',
      usage: '/fewer-permission-prompts',
      whenToUse: 'Wenn ständig dieselben Befehle bestätigt werden (npm test, git status, ls, etc.). Wenn der Workflow durch zu viele Permission-Dialoge unterbrochen wird.',
      projectTypes: ['Alle Projekte', 'Build/Test-Workflows'],
      steps: [
        { n: 1, title: 'Einige Sessions normal arbeiten', content: 'Claude beobachtet welche Befehle regelmäßig bestätigt werden. Je mehr Transcript-Daten, desto besser die Empfehlungen.' },
        { n: 2, title: '/fewer-permission-prompts ausführen', content: 'Claude analysiert häufig bestätigte Befehle und erstellt einen priorisierten Allowlist-Vorschlag.' },
        { n: 3, title: 'Vorschlag reviewen', content: 'Überprüfe die Liste. Entferne Befehle die weiterhin manuell bestätigt werden sollen (z. B. destruktive Operationen).' },
        { n: 4, title: 'Allowlist übernehmen', content: 'Bestätigen → Claude trägt die Allowlist in .claude/settings.json ein.' }
      ],
      tips: [
        'Destruktive Befehle (rm, git reset --hard, db-Drops) NICHT in die Allowlist – ein Klick als Sicherheitspuffer.',
        'Read-Only-Befehle (ls, cat, git status, git log) sind sichere Kandidaten.',
        'Die Allowlist kann jederzeit manuell in .claude/settings.json angepasst werden.'
      ],
      example: '/fewer-permission-prompts\n\n→ Häufig bestätigte Befehle:\n  npm test      (18x)\n  git status    (24x)\n  git diff      (12x)\n  cat [datei]   (31x)\n\n→ Empfohlene Allowlist:\n  "Bash(npm test*)",\n  "Bash(git status)",\n  "Bash(git diff*)",\n  "Read(**)"'
    },
    {
      id: 'skill-loop',
      name: '/loop',
      icon: '🔄',
      shortDesc: 'Prompt wiederholt in Intervallen ausführen',
      description: 'Führt einen Prompt oder Skill wiederholt in einem definierten Zeitintervall aus. Ideal für Monitoring-Tasks, wiederkehrende Checks oder wenn eine externe Bedingung abgewartet werden soll. Das Intervall kann fix angegeben oder vom Modell selbst bestimmt werden.',
      usage: '/loop 5m /code-review   # alle 5 Minuten\n/loop 1h "Prüfe ob neue PRs offen sind"\n/loop                    # Claude bestimmt Tempo selbst',
      whenToUse: 'Wenn eine CI/CD-Pipeline abgewartet werden soll. Für Status-Checks während eines langen Build-Prozesses. Für wiederkehrende Tasks die noch keinen festen Cron-Job rechtfertigen.',
      projectTypes: ['CI/CD Monitoring', 'Long-Running Builds', 'Status-Polling'],
      steps: [
        { n: 1, title: 'Task beschreiben', content: 'Was soll wiederholt ausgeführt werden? Ein anderer Skill (/code-review), ein Monitoring-Prompt oder ein Status-Check.' },
        { n: 2, title: 'Intervall wählen', content: 'Zeitangabe: 30s, 5m, 1h. Oder kein Intervall – dann bestimmt Claude selbst das sinnvollste Intervall basierend auf dem Task.' },
        { n: 3, title: '/loop starten', content: 'Claude läuft im Hintergrund und führt den Task wiederholt aus. Benachrichtigung kommt wenn etwas Wichtiges gefunden wird.' },
        { n: 4, title: 'Loop beenden', content: 'Eine neue Nachricht an Claude sendet oder Ctrl+C beendet den Loop.' }
      ],
      tips: [
        'Ohne Intervall (/loop prompt) wählt Claude selbst – oft intelligenter als ein festes Intervall.',
        'Für Build/Deploy-Wartezeiten: /loop mit passendem Intervall spart aktives Monitoring.',
        'Kombination möglich: /loop 10m /code-review prüft alle 10 Minuten auf neue Änderungen.'
      ],
      example: '/loop 2m "Führe npm test aus und melde wenn Tests wieder grün sind"\n\n[02:00] Tests: 3 Failures\n[04:00] Tests: 3 Failures\n[06:00] Tests: 1 Failure\n[08:00] ✅ Alle Tests grün! Loop beendet.'
    },
    {
      id: 'skill-schedule',
      name: '/schedule',
      icon: '📅',
      shortDesc: 'Wiederkehrende Cloud-Agenten planen',
      description: 'Erstellt, listet und verwaltet geplante Cloud-Agenten (Routinen) die nach einem Cron-Zeitplan ausgeführt werden – auch wenn VS Code geschlossen ist. Ideal für nächtliche Reviews, wöchentliche Dependency-Checks oder automatische Monitoring-Tasks.',
      usage: '/schedule        # Interaktiver Assistent\n/schedule list   # Bestehende Routinen anzeigen\n/schedule delete # Routine löschen',
      whenToUse: 'Für nächtliche automatische Code-Reviews. Für wöchentliche Dependency-Audits. Für geplante Reports oder Benachrichtigungen. Wenn /loop zu kurzlebig ist und ein dauerhafter Cron-Job benötigt wird.',
      projectTypes: ['Alle Projekte', 'Team-Projekte mit Monitoring'],
      steps: [
        { n: 1, title: '/schedule ausführen', content: 'Interaktiver Assistent fragt: Was soll ausgeführt werden? Wann? (Cron-Ausdruck oder natürlichsprachlich: "täglich um 9 Uhr").' },
        { n: 2, title: 'Routine konfigurieren', content: 'Task beschreiben (z. B. "/code-review und Report erstellen"), Zeitplan und Benachrichtigungskanal festlegen.' },
        { n: 3, title: 'Bestätigen und aktivieren', content: 'Claude zeigt die Konfiguration vor dem Speichern. Bestätigen → Routine wird in der Cloud registriert.' },
        { n: 4, title: 'Ergebnisse empfangen', content: 'Routinen laufen in der Cloud. Ergebnisse kommen als Benachrichtigung wenn die Bedingung erfüllt ist.' }
      ],
      tips: [
        'Routinen laufen auch wenn VS Code geschlossen ist – echte Cloud-Automatisierung.',
        'Cron-Ausdrücke oder natürlichsprachliche Zeitangaben werden unterstützt.',
        'Routinen jederzeit mit /schedule list und /schedule delete verwalten.'
      ],
      example: '/schedule\n\n"Jeden Morgen um 8 Uhr /code-review high ausführen\nund bei kritischen Findings benachrichtigen"\n\n→ Routine erstellt:\nName: Täglicher Code-Review\nZeitplan: 0 8 * * *\nTask: /code-review high\nBenachrichtigung: Bei kritischen Findings\nStatus: ✅ Aktiv'
    },
    {
      id: 'skill-claude-api',
      name: '/claude-api',
      icon: '🤖',
      shortDesc: 'Referenz für Claude API und Anthropic SDK',
      description: 'Umfassende Referenz für die Claude API und das Anthropic SDK. Beantwortet Fragen zu Modell-IDs, Preisen, Rate-Limits, Streaming, Tool-Use, MCP-Servern, Multi-Agenten-Setups und Caching. Immer auf Basis der aktuellsten Dokumentation.',
      usage: '/claude-api',
      whenToUse: 'Wenn eine Applikation mit der Claude API gebaut werden soll. Bei Fragen zu Modell-Wahl, Kosten oder Rate-Limits. Wenn Tool-Use, Streaming oder Prompt-Caching implementiert werden soll. Bei Fragen zu MCP-Servern.',
      projectTypes: ['AI-App-Entwicklung', 'Chatbot-Integration', 'Automatisierung', 'MCP-Server'],
      steps: [
        { n: 1, title: 'Frage stellen', content: '"Welches Modell für Batch-Processing mit niedrigen Kosten?" oder "Wie implementiere ich Streaming in Python?"' },
        { n: 2, title: 'Kontext angeben', content: 'Programmiersprache und Framework angeben für konkretes Code-Beispiel: "TypeScript mit dem Anthropic SDK."' },
        { n: 3, title: 'Code-Beispiele nutzen', content: 'Claude liefert direkt verwendbare Code-Beispiele für die aktuellste SDK-Version. Copy-paste-fähig.' },
        { n: 4, title: 'Aktuelle Infos', content: 'Preise und Modelle ändern sich – /claude-api liefert immer aktuelle Infos aus der Anthropic-Dokumentation.' }
      ],
      tips: [
        'Aktuellste Claude-Modelle: Opus 4.8, Sonnet 4.6, Haiku 4.5.',
        'Kostenstrategie: Haiku für einfache Tasks, Sonnet für komplexe, Opus für höchste Qualität.',
        'Prompt-Caching kann Kosten für wiederholende Prompts um bis zu 90% reduzieren.'
      ],
      example: '/claude-api\n\n"Streaming mit Tool-Use in TypeScript"\n\nimport Anthropic from "@anthropic-ai/sdk";\n\nconst client = new Anthropic();\n\nconst stream = await client.messages.stream({\n  model: "claude-sonnet-4-6",\n  max_tokens: 1024,\n  tools: [...],\n  messages: [...]\n});\n\nfor await (const event of stream) {\n  if (event.type === "content_block_delta") {\n    process.stdout.write(event.delta.text ?? "");\n  }\n}'
    }
  ],

  hooks: [
    {
      id: 'hooks-intro',
      title: 'Was sind Hooks?',
      icon: '🪝',
      description: 'Automatische Shell-Befehle die bei Claude Code Ereignissen ausgeführt werden',
      steps: [
        { n: 1, title: 'Hooks = automatische Reaktionen', content: 'Hooks sind Shell-Befehle, die Claude Code bei bestimmten Ereignissen automatisch ausführt. Damit kann man z. B. nach jedem Datei-Schreibvorgang automatisch lint laufen lassen, ohne es jedes Mal zu sagen.' },
        { n: 2, title: 'Konfiguration in settings.json', content: 'Hooks werden in .claude/settings.json (projektspezifisch) oder ~/.claude/settings.json (global) konfiguriert. Am einfachsten über /update-config.' },
        { n: 3, title: 'Hook-Ereignistypen', content: 'PreToolUse: vor einem Tool-Call ausführen. PostToolUse: nach einem Tool-Call ausführen. Notification: wenn Claude eine Benachrichtigung sendet. Stop: wenn Claude einen Task abschließt.' },
        { n: 4, title: 'Matcher: welche Tools triggern', content: 'Der "matcher" bestimmt welche Tool-Calls den Hook triggern. Beispiele: "Write" für Datei-Schreibvorgänge, "Bash" für Terminal-Befehle, "Edit" für Datei-Edits, "*" für alle Tools.' }
      ],
      codeExample: '// .claude/settings.json – Grundstruktur\n{\n  "hooks": {\n    "PostToolUse": [\n      {\n        "matcher": "Write",\n        "hooks": [\n          {\n            "type": "command",\n            "command": "npx eslint --fix $CLAUDE_TOOL_OUTPUT_FILE"\n          }\n        ]\n      }\n    ]\n  }\n}',
      tips: [
        'Hooks per /update-config konfigurieren – einfacher als manuelles JSON-Schreiben.',
        'Umgebungsvariable $CLAUDE_TOOL_OUTPUT_FILE enthält den Pfad der zuletzt geschriebenen Datei.',
        'Hooks können fehlschlagen ohne Claude zu stoppen – sie sind "fire and forget".'
      ]
    },
    {
      id: 'hooks-post-write',
      title: 'PostToolUse: Auto-Lint & Auto-Format',
      icon: '🧹',
      description: 'Automatisch Linting und Formatierung nach jedem Datei-Schreibvorgang',
      steps: [
        { n: 1, title: 'Anwendungsfall', content: 'Claude schreibt Code-Dateien – aber Formatierung und Linting werden oft vergessen. Mit einem PostToolUse-Hook laufen diese automatisch nach jedem Write/Edit.' },
        { n: 2, title: 'Hook konfigurieren', content: 'Matcher auf "Write|Edit" setzen (matched Schreib- und Editieroperationen). Befehl: eslint --fix, prettier --write, black, rustfmt etc.' },
        { n: 3, title: 'Testen', content: 'Eine Datei von Claude bearbeiten lassen und prüfen ob lint/format automatisch ausgeführt wird. Output erscheint im Terminal.' },
        { n: 4, title: 'Team-Setup', content: '.claude/settings.json mit dem Hook-Eintrag in Git einchecken. Alle Teammitglieder haben dann dasselbe Auto-Format-Verhalten.' }
      ],
      codeExample: '// Automatisches Linting + Formatierung nach Write/Edit\n{\n  "hooks": {\n    "PostToolUse": [\n      {\n        "matcher": "Write|Edit",\n        "hooks": [\n          {\n            "type": "command",\n            "command": "npx eslint --fix \\"$CLAUDE_TOOL_OUTPUT_FILE\\" 2>/dev/null; npx prettier --write \\"$CLAUDE_TOOL_OUTPUT_FILE\\" 2>/dev/null"\n          }\n        ]\n      }\n    ]\n  }\n}',
      tips: [
        '2>/dev/null unterdrückt Lint-Fehler-Ausgaben (Claude sieht sie sonst und könnte abgelenkt werden).',
        'Für TypeScript-Projekte: tsc --noEmit nach Write/Edit ausführen um Typ-Fehler sofort zu sehen.',
        'Mehrere Hooks können hintereinander in der "hooks"-Array kombiniert werden.'
      ]
    },
    {
      id: 'hooks-stop',
      title: 'Stop-Hook: Bei Aufgabenabschluss',
      icon: '🔔',
      description: 'Automatische Aktionen wenn Claude einen Task beendet',
      steps: [
        { n: 1, title: 'Anwendungsfall', content: 'Claude beendet einen längeren Task – aber man ist nicht am Rechner. Ein Stop-Hook kann eine Desktop-Benachrichtigung oder einen Sound auslösen.' },
        { n: 2, title: 'Hook konfigurieren', content: 'Ereignistyp "Stop" in settings.json. Befehl kann eine System-Notification, ein Sound, ein Slack-Webhook oder ein beliebiger Shell-Befehl sein.' },
        { n: 3, title: 'Windows-Benachrichtigung', content: 'Unter Windows: PowerShell-Befehl der eine Toast-Notification auslöst. Unter macOS: osascript oder terminal-notifier.' }
      ],
      codeExample: '// Desktop-Benachrichtigung wenn Claude fertig ist\n{\n  "hooks": {\n    "Stop": [\n      {\n        "hooks": [\n          {\n            "type": "command",\n            "command": "echo Claude ist fertig!"\n            // Windows-Alternative:\n            // "command": "msg * Claude ist fertig!"\n            // macOS-Alternative:\n            // "command": "osascript -e display notification Claude fertig with title Claude Code"\n          }\n        ]\n      }\n    ]\n  }\n}',
      tips: [
        'Stop-Hooks sind ideal für lang laufende Tasks (Refactoring, Test-Generierung, /review ultra).',
        'Auch nützlich: nach dem Stop automatisch git status ausgeben um zu sehen was geändert wurde.',
        'Webhook zu Slack oder Teams möglich: curl -X POST https://hooks.slack.com/... mit dem Status.'
      ]
    },
    {
      id: 'hooks-pretool',
      title: 'PreToolUse: Safety-Checks',
      icon: '🛡️',
      description: 'Sicherheitsprüfungen vor gefährlichen Tool-Calls ausführen',
      steps: [
        { n: 1, title: 'Anwendungsfall', content: 'Bestimmte Bash-Befehle sind destruktiv (rm -rf, git reset --hard, DROP TABLE). Ein PreToolUse-Hook kann diese loggen oder einen zusätzlichen Check auslösen.' },
        { n: 2, title: 'Hook konfigurieren', content: 'Matcher auf "Bash" setzen. Der Hook-Befehl kann Logging, Backups oder externe Checks auslösen. PreToolUse läuft BEVOR der Befehl ausgeführt wird.' },
        { n: 3, title: 'Logging aller Bash-Befehle', content: 'Alle von Claude ausgeführten Befehle in eine Log-Datei schreiben – nützlich für Audit-Zwecke oder Debugging.' }
      ],
      codeExample: '// Alle Bash-Befehle loggen\n{\n  "hooks": {\n    "PreToolUse": [\n      {\n        "matcher": "Bash",\n        "hooks": [\n          {\n            "type": "command",\n            "command": "echo \\"$(date): $CLAUDE_TOOL_INPUT\\" >> ~/.claude/bash-audit.log"\n          }\n        ]\n      }\n    ]\n  }\n}',
      tips: [
        'PreToolUse-Hooks können einen Tool-Call nicht blockieren – nur Code-Ausführung kann das (Exit-Code != 0 stoppt den Hook, nicht den Tool-Call).',
        'Für echte Sicherheits-Gates: Permission-Settings in settings.json verwenden ("deny: [...]").',
        '$CLAUDE_TOOL_INPUT enthält die Parameter des Tool-Calls als JSON-String.'
      ]
    }
  ],

  github: [
    {
      id: 'branches-commits',
      title: 'Branches & Commits',
      description: 'Saubere Git-Hygiene mit Claude-Unterstützung',
      steps: [
        {
          title: 'Feature-Branch erstellen',
          content: 'Im VS Code Terminal: <code>git checkout -b feat/mein-feature</code>. Naming-Convention: <code>feat/</code>, <code>fix/</code>, <code>refactor/</code>, <code>chore/</code> als Präfix.'
        },
        {
          title: 'Logisch gruppiert stagen',
          content: '<code>git add [dateien]</code> – nur zusammengehörende Änderungen zusammen stagen. Claude kann helfen, logische Commits zu planen: "Wie sollte ich diese Änderungen aufteilen?"'
        },
        {
          title: 'Commit-Message generieren lassen',
          content: '<code>/commit</code> in Claude Code eingeben. Claude liest den Diff und erstellt eine strukturierte Message nach Conventional Commits.'
        },
        {
          title: 'Mit Issue verknüpfen',
          content: 'Claude fügt auf Wunsch <code>Closes #123</code> in den Commit-Body ein – das schließt das zugehörige GitHub Issue automatisch beim Merge.'
        }
      ],
      commands: ['git checkout -b feat/feature-name', 'git add src/feature.ts src/feature.test.ts', '/commit', 'git log --oneline -5'],
      tips: [
        'Conventional Commits (feat:, fix:, etc.) ermöglichen automatische Changelogs und Semantic Versioning.',
        'Ein Commit = eine logische Änderung. Nie "misc fixes" oder "WIP" committen.',
        'Claude kann den gesamten Commit-Plan für ein Feature im Voraus erstellen: "Wie würdest du diese Implementierung in Commits aufteilen?"'
      ]
    },
    {
      id: 'pull-requests',
      title: 'Pull Requests erstellen',
      description: 'Professionelle PRs, die den Review-Prozess beschleunigen',
      steps: [
        {
          title: 'Commits überprüfen',
          content: 'Sicherstellen, dass alle Commits auf dem Feature-Branch sind: <code>git log --oneline main..HEAD</code>'
        },
        {
          title: 'PR-Beschreibung generieren',
          content: '<code>/pr</code> in Claude Code eingeben. Claude analysiert alle Commits seit <code>main</code> und erstellt einen vollständigen PR-Titel und Beschreibung.'
        },
        {
          title: 'Branch pushen',
          content: '<code>git push -u origin HEAD</code> – der Branch wird auf GitHub hochgeladen. GitHub zeigt direkt den Link zum PR-Erstellen an.'
        },
        {
          title: 'PR auf GitHub ausfüllen',
          content: 'Die generierte Beschreibung in das Formular einfügen, Labels und Reviewer hinzufügen, Draft aktivieren falls noch in Arbeit.'
        },
        {
          title: 'Self-Review vor Merge',
          content: 'Falls kein externer Reviewer: <code>/review ultra</code> für einen tiefen Self-Review, bevor man selbst merged.'
        }
      ],
      commands: ['git log --oneline main..HEAD', '/pr', 'git push -u origin HEAD', 'gh pr create --draft'],
      tips: [
        'PRs sollten klein sein – max. ~400 Zeilen Diff für effektiven Review.',
        'Screenshots bei UI-Änderungen immer anhängen – beschleunigt den Review erheblich.',
        'Draft PRs (<code>gh pr create --draft</code>) für Work-in-Progress nutzen, um früh Feedback zu erhalten.'
      ]
    },
    {
      id: 'code-review',
      title: 'Code-Reviews durchführen',
      description: 'Claude als Review-Assistent für fremde PRs',
      steps: [
        {
          title: 'PR-Branch auschecken',
          content: '<code>gh pr checkout [PR-NUMMER]</code> (GitHub CLI) oder manuell: <code>git fetch origin && git checkout feature-branch</code>'
        },
        {
          title: 'Automatischen Review starten',
          content: '<code>/review</code> eingeben – Claude prüft alle Änderungen auf Bugs, Security-Issues, Performance und Code-Qualität.'
        },
        {
          title: 'Tiefgehenden Review für kritische PRs',
          content: '<code>/review ultra</code> für Multi-Agenten-Review. Findings werden priorisiert: kritisch / wichtig / minor.'
        },
        {
          title: 'Review-Kommentare formulieren lassen',
          content: '"Formuliere die kritischen Findings als konstruktive GitHub-Review-Kommentare auf Englisch." → Direkt in GitHub einfügbar.'
        }
      ],
      commands: ['gh pr checkout 123', '/review', '/review ultra', 'gh pr review --comment -b "[KOMMENTAR]"'],
      tips: [
        'Immer erst die PR-Beschreibung lesen, bevor /review gestartet wird – gibt Claude wertvollen Kontext.',
        'Spezifische Review-Aspekte anfragen: "Reviewe nur die Security-Aspekte" oder "Fokussiere auf Performance."',
        'Claude kann auch erklären, warum ein bestimmter Code-Abschnitt so geschrieben wurde – hilfreich vor einem Kommentar.'
      ]
    },
    {
      id: 'issues-implementation',
      title: 'GitHub Issues umsetzen',
      description: 'Direkt vom Issue zur Implementierung mit Claude',
      steps: [
        {
          title: 'Issue-Text aus GitHub kopieren',
          content: 'Den vollständigen Issue-Text kopieren: Titel, Beschreibung, Akzeptanzkriterien, zugewiesene Labels.'
        },
        {
          title: 'Als Kontext an Claude übergeben',
          content: '"Hier ist das GitHub Issue, das ich implementieren soll: [ISSUE-TEXT]. Analysiere die Anforderungen und erstelle einen Implementierungsplan."'
        },
        {
          title: 'Feature-Branch mit Issue-Referenz',
          content: 'Branch-Name mit Issue-Nummer: <code>git checkout -b feat/issue-42-user-auth</code> → macht Zuordnung auf GitHub sofort klar.'
        },
        {
          title: 'Issue automatisch schließen',
          content: 'Claude fügt in PR-Beschreibung und Commit-Message <code>Closes #42</code> ein → Issue wird beim Merge automatisch geschlossen.'
        }
      ],
      commands: ['gh issue view 42', 'git checkout -b feat/issue-42-feature', '/commit  # Claude fügt Closes #42 ein', 'gh pr create'],
      tips: [
        'Issue-Labels geben Claude Kontext: "bug" vs. "enhancement" vs. "security" ändert den Fokus.',
        'Bei unklaren Anforderungen: Claude fragen, welche Punkte im Issue-Kommentar noch geklärt werden müssen.',
        'Mit <code>gh issue view [NR]</code> (GitHub CLI) kann man Issues direkt im Terminal lesen.'
      ]
    },
    {
      id: 'ci-cd-debugging',
      title: 'CI/CD-Fehler debuggen',
      description: 'GitHub Actions Fehler schnell analysieren und beheben',
      steps: [
        {
          title: 'Fehlgeschlagene Logs öffnen',
          content: 'GitHub → Actions → fehlgeschlagener Workflow → fehlgeschlagener Job. Mit GitHub CLI: <code>gh run view --log-failed</code> zeigt direkt nur die Fehler.'
        },
        {
          title: 'Logs als Kontext übergeben',
          content: '"Meine GitHub Actions Pipeline schlägt fehl. Hier sind die Logs: [LOGS]. Was ist die Ursache?" → Claude analysiert Fehler und Kontext.'
        },
        {
          title: 'Workflow-Datei mitgeben',
          content: 'Die entsprechende <code>.github/workflows/*.yml</code> mitzeigen: "Hier ist der Workflow. Wie muss er geändert werden?"'
        },
        {
          title: 'Fix implementieren und neu triggern',
          content: 'Fix committen und pushen. Pipeline neu triggern: <code>gh run rerun --failed</code> oder per Push.'
        }
      ],
      commands: ['gh run view --log-failed', 'cat .github/workflows/ci.yml', 'gh run rerun --failed'],
      tips: [
        'Umgebungsunterschiede beachten: lokal erfolgreich ≠ CI erfolgreich (Node-Version, OS, Secrets, Caching).',
        'Bei Matrix-Builds: welche Kombination schlägt fehl? Das schränkt die Fehlersuche erheblich ein.',
        'Secrets in CI können nicht direkt von Claude gesehen werden – Platzhalter im Prompt verwenden.'
      ]
    },
    {
      id: 'merge-conflicts',
      title: 'Merge Conflicts lösen',
      description: 'Konflikte verstehen und sicher auflösen',
      steps: [
        {
          title: 'Konflikt-Status prüfen',
          content: '<code>git status</code> zeigt alle Dateien mit Konflikten. VS Code markiert Konflikte inline mit "Current Change" (HEAD) / "Incoming Change" (zu mergender Branch).'
        },
        {
          title: 'Konflikt erklären lassen',
          content: 'Conflicted File öffnen, den Konflikt-Abschnitt in Claude kopieren: "Erkläre mir diesen Merge-Konflikt. Was machen die beiden Versionen?" → Kontext vor Entscheidung.'
        },
        {
          title: 'Resolution vorschlagen lassen',
          content: '"Welche Version ist korrekt, oder wie sollten beide Versionen kombiniert werden?" → Claude schlägt die optimale Resolution vor und erklärt warum.'
        },
        {
          title: 'Auflösen, testen, committen',
          content: 'Konflikt-Marker (<code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>) entfernen, Tests ausführen, stagen und committen.'
        }
      ],
      commands: ['git status', 'git diff --diff-filter=U', 'git add [resolved-file]', 'git merge --continue'],
      tips: [
        'Beide Seiten erst verstehen, bevor man Claude nach einer Resolution fragt.',
        'Nach der Resolution unbedingt Tests ausführen – logische Konflikte werden nicht von Git erkannt.',
        'VS Code Merge Editor (drei-Panel-Ansicht) und Claude-Erklärungen sind eine gute Kombination.'
      ]
    },
    {
      id: 'release-notes',
      title: 'Release Notes generieren',
      description: 'Strukturierte Changelogs aus der Git-History',
      steps: [
        {
          title: 'Commits seit letztem Release sammeln',
          content: '<code>git log v1.0.0..HEAD --format="%s (%h)"</code> – listet alle Commit-Messages mit Short-Hash seit dem letzten Tag. Output kopieren.'
        },
        {
          title: 'Release Notes generieren',
          content: '"Erstelle Release Notes für Version [VERSION] basierend auf diesen Commits: [GIT LOG OUTPUT]. Struktur: New Features, Bug Fixes, Breaking Changes, Chores."'
        },
        {
          title: 'Auf GitHub veröffentlichen',
          content: 'GitHub → Releases → "Draft a new release" → Tag erstellen → generierten Text einfügen → Publizieren. Oder via CLI: <code>gh release create v1.1.0</code>.'
        }
      ],
      commands: ['git log v1.0.0..HEAD --format="%s (%h)"', 'git tag v1.1.0', 'gh release create v1.1.0 --generate-notes'],
      tips: [
        'Conventional Commits (feat:, fix:, etc.) erlauben automatische Kategorisierung der Release Notes.',
        '<code>gh release create --generate-notes</code> (GitHub CLI) erstellt automatisch Notes aus PRs.',
        'Bei Breaking Changes immer explizit auf Migration-Schritte hinweisen lassen.'
      ]
    }
  ]
};
