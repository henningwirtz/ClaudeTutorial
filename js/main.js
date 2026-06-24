/* ===== Utility ===== */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeCopyBtn(text, inline = false, recentId = null) {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  if (inline) btn.style.position = 'static';
  btn.innerHTML = '📋 Kopieren';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (recentId) recordRecent(recentId);
    navigator.clipboard.writeText(text).then(() => {
      btn.innerHTML = '✓ Kopiert';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = '📋 Kopieren';
        btn.classList.remove('copied');
      }, 2000);
    }).catch(() => {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      btn.innerHTML = '✓ Kopiert';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = '📋 Kopieren';
        btn.classList.remove('copied');
      }, 2000);
    });
  });
  return btn;
}

function makeCodeBlock(text, label = '', recentId = null) {
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block-wrapper';

  if (label) {
    const lbl = document.createElement('div');
    lbl.className = 'code-block-label';
    lbl.textContent = label;
    wrapper.appendChild(lbl);
  }

  const pre = document.createElement('pre');
  pre.className = 'code-block';
  pre.textContent = text;
  wrapper.appendChild(pre);
  wrapper.appendChild(makeCopyBtn(text, false, recentId));
  return wrapper;
}

/* ===== Theme Toggle ===== */

const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('cc-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Light Mode aktivieren' : 'Dark Mode aktivieren');
}

(function initTheme() {
  const saved = localStorage.getItem('cc-theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(saved || preferred);
})();

themeToggle.addEventListener('click', () => {
  setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ===== Mobile Sidebar ===== */

const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const hamburger = document.getElementById('hamburger');

function openSidebar() {
  sidebar.classList.add('open');
  backdrop.classList.add('visible');
  hamburger.setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('visible');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', openSidebar);
backdrop.addEventListener('click', closeSidebar);

/* ===== Accordion helper ===== */

function setupAccordionItem(item) {
  const trigger = item.querySelector('.accordion-trigger');
  const body = item.querySelector('.accordion-body');

  trigger.addEventListener('click', () => {
    const isOpen = trigger.classList.contains('open');
    trigger.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);
    trigger.setAttribute('aria-expanded', String(!isOpen));
    if (!isOpen && item.dataset.recentId) recordRecent(item.dataset.recentId);
  });
}

/* ===== Render: Slash Commands ===== */

const COMMAND_FILTERS = [
  { id: 'all', label: 'Alle' },
  { id: 'review', label: '🔍 Review', tags: ['review', 'qualität', 'lint'] },
  { id: 'git', label: '🔀 Git & GitHub', tags: ['git', 'github', 'commit', 'pr', 'pull-request', 'conventional-commits'] },
  { id: 'debugging', label: '🐛 Debugging', tags: ['debugging', 'fehler', 'typescript'] },
  { id: 'tests', label: '✅ Tests', tags: ['tests', 'tdd', 'unit-test'] },
  { id: 'kontext', label: '🧠 Kontext', tags: ['kontext', 'tokens', 'session', 'memory', 'persistenz', 'reset', 'performance'] },
  { id: 'konfiguration', label: '⚙️ Config', tags: ['konfiguration', 'settings', 'permissions'] },
  { id: 'lernen', label: '📚 Lernen', tags: ['verstehen', 'lernen', 'dokumentation', 'onboarding', 'hilfe', 'übersicht', 'commands'] },
];

let activeCommandFilter = 'all';

function filterCommandsByTag(filterId) {
  activeCommandFilter = filterId;
  const filter = COMMAND_FILTERS.find(f => f.id === filterId);
  document.querySelectorAll('#commands-list .accordion-item').forEach(item => {
    if (filterId === 'all') {
      item.classList.remove('hidden');
    } else {
      const itemTags = (item.dataset.tags || '').split(',');
      const match = filter.tags.some(t => itemTags.includes(t));
      item.classList.toggle('hidden', !match);
    }
  });
  const visible = document.querySelectorAll('#commands-list .accordion-item:not(.hidden)').length;
  document.getElementById('commands-empty').classList.toggle('visible', visible === 0);
}

function renderCommands() {
  const tagsEl = document.getElementById('command-tags');
  const list = document.getElementById('commands-list');

  COMMAND_FILTERS.forEach((filter, i) => {
    const tab = document.createElement('button');
    tab.className = 'category-tab' + (i === 0 ? ' active' : '');
    tab.dataset.filter = filter.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.textContent = filter.label;
    tab.addEventListener('click', () => {
      document.querySelectorAll('#command-tags .category-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      filterCommandsByTag(filter.id);
    });
    tagsEl.appendChild(tab);
  });

  DATA.commands.forEach((cmd, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');
    item.dataset.text = [cmd.name, cmd.shortDesc, cmd.description, ...(cmd.tags || [])].join(' ').toLowerCase();
    item.dataset.tags = (cmd.tags || []).join(',');
    item.dataset.recentId = 'cmd-' + cmd.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="accordion-name">' + escapeHtml(cmd.name) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(cmd.shortDesc) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('cmd-' + cmd.id, cmd.name));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');

    const inner = document.createElement('div');

    // Description
    const descLabel = document.createElement('div');
    descLabel.className = 'detail-label';
    descLabel.textContent = 'Beschreibung';
    const desc = document.createElement('p');
    desc.className = 'detail-desc';
    desc.innerHTML = cmd.description;
    inner.appendChild(descLabel);
    inner.appendChild(desc);

    // Syntax
    if (cmd.syntax) {
      const synLabel = document.createElement('div');
      synLabel.className = 'detail-label';
      synLabel.textContent = 'Syntax';
      inner.appendChild(synLabel);
      inner.appendChild(makeCodeBlock(cmd.syntax));
    }

    // Example
    if (cmd.example) {
      const exLabel = document.createElement('div');
      exLabel.className = 'detail-label';
      exLabel.textContent = 'Beispiel';
      inner.appendChild(exLabel);
      inner.appendChild(makeCodeBlock(cmd.example));
    }

    // Tip
    if (cmd.tip) {
      const tipBox = document.createElement('div');
      tipBox.className = 'tip-box';
      tipBox.innerHTML = '<span class="tip-icon" aria-hidden="true">💡</span><span>' + cmd.tip + '</span>';
      inner.appendChild(tipBox);
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Render: Prompt-Vorlagen ===== */

let activeCategory = 'all';

function renderTemplates() {
  const tabsEl = document.getElementById('template-tabs');
  const listEl = document.getElementById('templates-list');

  // "Alle" tab
  tabsEl.appendChild(makeCategoryTab('all', '🗂️ Alle', true));

  DATA.templateCategories.forEach(cat => {
    tabsEl.appendChild(makeCategoryTab(cat.id, cat.icon + ' ' + cat.name, false));

    cat.templates.forEach(tpl => {
      const card = document.createElement('div');
      card.className = 'template-card';
      card.dataset.category = cat.id;
      card.dataset.recentId = 'tpl-' + tpl.id;
      card.dataset.text = [tpl.title, tpl.description, cat.name, ...(tpl.tags || [])].join(' ').toLowerCase();

      const header = document.createElement('div');
      header.className = 'template-header';
      header.setAttribute('role', 'button');
      header.setAttribute('tabindex', '0');
      header.innerHTML =
        '<div>' +
          '<div class="template-title">' + escapeHtml(tpl.title) + '</div>' +
          '<div class="template-desc">' + escapeHtml(tpl.description) + '</div>' +
        '</div>';
      const headerRight = document.createElement('div');
      headerRight.className = 'template-header-right';
      headerRight.appendChild(makeFavBtn('tpl-' + tpl.id, tpl.title));
      const chevronSpan = document.createElement('span');
      chevronSpan.className = 'accordion-chevron';
      chevronSpan.setAttribute('aria-hidden', 'true');
      chevronSpan.textContent = '▾';
      headerRight.appendChild(chevronSpan);
      header.appendChild(headerRight);

      const bodyEl = document.createElement('div');
      bodyEl.className = 'template-body';

      const content = document.createElement('div');
      content.className = 'template-content';
      content.appendChild(makeCodeBlock(tpl.template, 'Vorlage – in Claude Code einfügen'));
      bodyEl.appendChild(content);

      card.appendChild(header);
      card.appendChild(bodyEl);
      listEl.appendChild(card);

      function toggleTemplate() {
        const isOpen = header.classList.contains('open');
        header.classList.toggle('open', !isOpen);
        bodyEl.classList.toggle('open', !isOpen);
        const chevron = header.querySelector('.accordion-chevron');
        if (chevron) chevron.style.transform = isOpen ? '' : 'rotate(180deg)';
        if (!isOpen) recordRecent('tpl-' + tpl.id);
      }

      header.addEventListener('click', toggleTemplate);
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTemplate(); }
      });
    });
  });
}

function makeCategoryTab(id, label, active) {
  const tab = document.createElement('button');
  tab.className = 'category-tab' + (active ? ' active' : '');
  tab.dataset.category = id;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-selected', active ? 'true' : 'false');
  tab.textContent = label;
  tab.addEventListener('click', () => {
    document.querySelectorAll('.category-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeCategory = id;
    filterTemplatesByCategory(id);
  });
  return tab;
}

function filterTemplatesByCategory(catId) {
  document.querySelectorAll('.template-card').forEach(card => {
    const match = catId === 'all' || card.dataset.category === catId;
    card.classList.toggle('hidden', !match);
  });
  const visible = document.querySelectorAll('.template-card:not(.hidden)').length;
  document.getElementById('templates-empty').classList.toggle('visible', visible === 0);
}

/* ===== Render: Workflows ===== */

function makeWorkflowSteps(steps) {
  const stepsEl = document.createElement('div');
  stepsEl.className = 'workflow-steps';
  steps.forEach(step => {
    const stepEl = document.createElement('div');
    stepEl.className = 'workflow-step';
    stepEl.innerHTML =
      '<div class="step-number">' + step.n + '</div>' +
      '<div class="step-content">' +
        '<div class="step-title">' + escapeHtml(step.title) + '</div>' +
        '<div class="step-desc">' + step.content + '</div>' +
      '</div>';
    stepsEl.appendChild(stepEl);
  });
  return stepsEl;
}

function makeGithubIntegrationBlock(gi) {
  const block = document.createElement('div');
  block.className = 'github-integration-block';

  const trigger = document.createElement('button');
  trigger.className = 'github-integration-trigger';
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = '<span class="github-integration-icon">🐙</span><span>GitHub-Integration</span><span class="accordion-chevron" aria-hidden="true">▾</span>';

  const body = document.createElement('div');
  body.className = 'github-integration-body';

  if (gi.steps && gi.steps.length) {
    const stepsLabel = document.createElement('div');
    stepsLabel.className = 'detail-label';
    stepsLabel.textContent = 'Schritte';
    body.appendChild(stepsLabel);
    const ul = document.createElement('ul');
    ul.className = 'tips-list';
    gi.steps.forEach(s => {
      const li = document.createElement('li');
      li.innerHTML = s;
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  if (gi.commands && gi.commands.length) {
    const cmdLabel = document.createElement('div');
    cmdLabel.className = 'detail-label';
    cmdLabel.style.marginTop = '14px';
    cmdLabel.textContent = 'Befehle';
    body.appendChild(cmdLabel);
    const cmdList = document.createElement('div');
    cmdList.className = 'command-list';
    gi.commands.forEach(cmd => {
      const cmdItem = document.createElement('div');
      cmdItem.className = 'command-item';
      const cmdText = document.createElement('span');
      cmdText.className = 'command-text';
      cmdText.textContent = cmd;
      cmdItem.appendChild(cmdText);
      cmdItem.appendChild(makeCopyBtn(cmd, true));
      cmdList.appendChild(cmdItem);
    });
    body.appendChild(cmdList);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = trigger.classList.contains('open');
    trigger.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);
    trigger.setAttribute('aria-expanded', String(!isOpen));
  });

  block.appendChild(trigger);
  block.appendChild(body);
  return block;
}

function renderWorkflows() {
  const list = document.getElementById('workflows-list');
  const wf = DATA.workflows;

  // Master workflow block
  const masterEl = document.createElement('div');
  masterEl.className = 'master-workflow';

  const masterHeader = document.createElement('div');
  masterHeader.className = 'master-workflow-header';
  masterHeader.innerHTML =
    '<div class="master-workflow-badge">⚡ Universeller Workflow</div>' +
    '<h3 class="master-workflow-title">' + escapeHtml(wf.master.title) + '</h3>' +
    '<p class="master-workflow-desc">' + escapeHtml(wf.master.description) + '</p>';
  masterEl.appendChild(masterHeader);
  masterEl.appendChild(makeWorkflowSteps(wf.master.steps));
  list.appendChild(masterEl);

  // Subworkflows label
  const subLabel = document.createElement('div');
  subLabel.className = 'sub-workflows-label';
  subLabel.textContent = 'Spezifische Subworkflows';
  list.appendChild(subLabel);

  // Subworkflow accordion items
  wf.sub.forEach((sub, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchText = [sub.title, sub.description, ...sub.steps.map(s => s.title + ' ' + s.content)];
    if (sub.tips) searchText.push(...sub.tips);
    if (sub.githubIntegration) searchText.push(...(sub.githubIntegration.steps || []), ...(sub.githubIntegration.commands || []));
    item.dataset.text = searchText.join(' ').toLowerCase();
    item.dataset.recentId = 'wf-' + sub.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="accordion-title">' + escapeHtml(sub.title) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(sub.description) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('wf-' + sub.id, sub.title));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    inner.appendChild(makeWorkflowSteps(sub.steps));

    if (sub.tips && sub.tips.length) {
      const tipsLabel = document.createElement('div');
      tipsLabel.className = 'detail-label';
      tipsLabel.style.marginTop = '20px';
      tipsLabel.textContent = 'Tipps';
      inner.appendChild(tipsLabel);
      inner.appendChild(makeTipsList(sub.tips));
    }

    if (sub.githubIntegration) {
      inner.appendChild(makeGithubIntegrationBlock(sub.githubIntegration));
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Render: GitHub ===== */

function renderGithub() {
  const list = document.getElementById('github-list');

  DATA.github.forEach((gh, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchText = [gh.title, gh.description, ...gh.steps.map(s => s.title + ' ' + s.content)];
    if (gh.commands) searchText.push(...gh.commands);
    if (gh.tips) searchText.push(...gh.tips);
    item.dataset.text = searchText.join(' ').toLowerCase();
    item.dataset.recentId = 'gh-' + gh.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="accordion-title">' + escapeHtml(gh.title) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(gh.description) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('gh-' + gh.id, gh.title));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    // Steps
    const stepsEl = document.createElement('div');
    stepsEl.className = 'workflow-steps';
    gh.steps.forEach((step, si) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'workflow-step';
      stepEl.innerHTML =
        '<div class="step-number">' + (si + 1) + '</div>' +
        '<div class="step-content">' +
          '<div class="step-title">' + escapeHtml(step.title) + '</div>' +
          '<div class="step-desc">' + step.content + '</div>' +
        '</div>';
      stepsEl.appendChild(stepEl);
    });
    inner.appendChild(stepsEl);

    // Commands
    if (gh.commands && gh.commands.length) {
      const cmdLabel = document.createElement('div');
      cmdLabel.className = 'detail-label';
      cmdLabel.style.marginTop = '20px';
      cmdLabel.textContent = 'Nützliche Befehle';
      inner.appendChild(cmdLabel);

      const cmdList = document.createElement('div');
      cmdList.className = 'command-list';
      gh.commands.forEach(cmd => {
        const cmdItem = document.createElement('div');
        cmdItem.className = 'command-item';
        const cmdText = document.createElement('span');
        cmdText.className = 'command-text';
        cmdText.textContent = cmd;
        cmdItem.appendChild(cmdText);
        cmdItem.appendChild(makeCopyBtn(cmd, true));
        cmdList.appendChild(cmdItem);
      });
      inner.appendChild(cmdList);
    }

    // Tips
    if (gh.tips && gh.tips.length) {
      const tipsLabel = document.createElement('div');
      tipsLabel.className = 'detail-label';
      tipsLabel.style.marginTop = '20px';
      tipsLabel.textContent = 'Tipps';
      inner.appendChild(tipsLabel);
      inner.appendChild(makeTipsList(gh.tips, true));
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Render: Token-Management ===== */

function renderTokens() {
  const list = document.getElementById('tokens-list');

  DATA.tokens.forEach((card, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchParts = [card.title, card.description];
    if (card.items) card.items.forEach(it => searchParts.push(it.label, it.text));
    if (card.table) card.table.forEach(row => searchParts.push(row.aspect, row.compact, row.clear));
    if (card.tip) searchParts.push(card.tip);
    item.dataset.text = searchParts.join(' ').toLowerCase();
    item.dataset.recentId = 'tok-' + card.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="token-card-icon" aria-hidden="true">' + card.icon + '</span>' +
      '<span class="accordion-title">' + escapeHtml(card.title) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(card.description) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('tok-' + card.id, card.title));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    if (card.items) {
      card.items.forEach(it => {
        const label = document.createElement('div');
        label.className = 'detail-label';
        label.textContent = it.label;
        const text = document.createElement('p');
        text.className = 'detail-desc';
        text.textContent = it.text;
        inner.appendChild(label);
        inner.appendChild(text);
      });
    }

    if (card.table) {
      const tableWrap = document.createElement('div');
      tableWrap.className = 'token-table';
      const headerRow = document.createElement('div');
      headerRow.className = 'token-table-row token-table-header';
      headerRow.innerHTML = '<div class="token-table-cell"></div><div class="token-table-cell">/compact</div><div class="token-table-cell">/clear</div>';
      tableWrap.appendChild(headerRow);
      card.table.forEach(row => {
        const tr = document.createElement('div');
        tr.className = 'token-table-row';
        tr.innerHTML =
          '<div class="token-table-cell token-table-label">' + escapeHtml(row.aspect) + '</div>' +
          '<div class="token-table-cell">' + escapeHtml(row.compact) + '</div>' +
          '<div class="token-table-cell">' + escapeHtml(row.clear) + '</div>';
        tableWrap.appendChild(tr);
      });
      inner.appendChild(tableWrap);
    }

    if (card.tip) {
      const tipBox = document.createElement('div');
      tipBox.className = 'tip-box';
      tipBox.innerHTML = '<span class="tip-icon" aria-hidden="true">💡</span><span>' + escapeHtml(card.tip) + '</span>';
      inner.appendChild(tipBox);
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Render: VSCode-Integration ===== */

function renderVscode() {
  const list = document.getElementById('vscode-list');

  DATA.vscode.forEach((card, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchParts = [card.title, card.description];
    if (card.items) card.items.forEach(it => searchParts.push(it.label, it.text));
    item.dataset.text = searchParts.join(' ').toLowerCase();
    item.dataset.recentId = 'vs-' + card.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="token-card-icon" aria-hidden="true">' + card.icon + '</span>' +
      '<span class="accordion-title">' + escapeHtml(card.title) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(card.description) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('vs-' + card.id, card.title));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    if (card.items) {
      card.items.forEach(it => {
        const label = document.createElement('div');
        label.className = 'detail-label';
        label.textContent = it.label;
        const text = document.createElement('p');
        text.className = 'detail-desc';
        text.textContent = it.text;
        inner.appendChild(label);
        inner.appendChild(text);
      });
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Tips list helper ===== */

function makeTipsList(tips, allowHtml = false) {
  const ul = document.createElement('ul');
  ul.className = 'tips-list';
  tips.forEach(tip => {
    const li = document.createElement('li');
    if (allowHtml) li.innerHTML = tip;
    else li.textContent = tip;
    ul.appendChild(li);
  });
  return ul;
}

/* ===== Live Search ===== */

function setupSearch() {
  const input = document.getElementById('search');

  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();

    if (!query) {
      document.querySelectorAll('.accordion-item, .template-card, .snippet-card').forEach(el => el.classList.remove('hidden'));
      filterTemplatesByCategory(activeCategory);
      filterCommandsByTag(activeCommandFilter);
      document.querySelectorAll('.search-empty').forEach(el => el.classList.remove('visible'));
      return;
    }

    // Commands
    let n = filterItems('#commands-list .accordion-item', query);
    document.getElementById('commands-empty').classList.toggle('visible', n === 0);

    // Templates – ignore category filter during search
    let t = 0;
    document.querySelectorAll('.template-card').forEach(card => {
      const match = (card.dataset.text || '').includes(query);
      card.classList.toggle('hidden', !match);
      if (match) t++;
    });
    document.getElementById('templates-empty').classList.toggle('visible', t === 0);

    // Workflows (only sub-workflow accordion items, master is always shown)
    n = filterItems('#workflows-list .accordion-item', query);
    document.getElementById('workflows-empty').classList.toggle('visible', n === 0);

    // GitHub
    n = filterItems('#github-list .accordion-item', query);
    document.getElementById('github-empty').classList.toggle('visible', n === 0);

    // Tokens
    n = filterItems('#tokens-list .accordion-item', query);
    document.getElementById('tokens-empty').classList.toggle('visible', n === 0);

    // VSCode
    n = filterItems('#vscode-list .accordion-item', query);
    document.getElementById('vscode-empty').classList.toggle('visible', n === 0);

    // Skills
    n = filterItems('#skills-list .accordion-item', query);
    document.getElementById('skills-empty').classList.toggle('visible', n === 0);

    // Hooks
    n = filterItems('#hooks-list .accordion-item', query);
    document.getElementById('hooks-empty').classList.toggle('visible', n === 0);

    // Eigene Snippets
    const totalSnips = document.querySelectorAll('#snippets-list .snippet-card').length;
    const sc = filterItems('#snippets-list .snippet-card', query);
    document.getElementById('snippets-search-empty').classList.toggle('visible', totalSnips > 0 && sc === 0);
  });
}

function filterItems(selector, query) {
  let visible = 0;
  document.querySelectorAll(selector).forEach(item => {
    const match = (item.dataset.text || '').includes(query);
    item.classList.toggle('hidden', !match);
    if (match) visible++;
  });
  return visible;
}

/* ===== Favorites ===== */

const FAVORITES_KEY = 'claudeguide_favorites';

function getFavorites() {
  try { return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'); }
  catch { return []; }
}

function saveFavorites(ids) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) favs.push(id);
  else favs.splice(idx, 1);
  saveFavorites(favs);
  syncFavoriteButtons(id, idx === -1);
  renderFavorites();
}

function syncFavoriteButtons(id, active) {
  document.querySelectorAll('.fav-btn[data-fav-id="' + id + '"]').forEach(btn => {
    btn.classList.toggle('fav-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.title = active ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen';
  });
}

function makeFavBtn(id, label) {
  const btn = document.createElement('button');
  btn.className = 'fav-btn' + (isFavorite(id) ? ' fav-active' : '');
  btn.dataset.favId = id;
  btn.setAttribute('aria-pressed', String(isFavorite(id)));
  btn.setAttribute('aria-label', 'Zu Favoriten hinzufügen: ' + label);
  btn.title = isFavorite(id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen';
  btn.textContent = '★';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(id);
  });
  return btn;
}

function renderFavorites() {
  const list = document.getElementById('favorites-list');
  const empty = document.getElementById('favorites-empty');
  const favIds = getFavorites();

  list.innerHTML = '';

  if (favIds.length === 0) {
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  favIds.forEach(id => {
    const entry = findFavoriteEntry(id);
    if (!entry) return;

    const card = document.createElement('div');
    card.className = 'fav-card';

    const header = document.createElement('div');
    header.className = 'fav-card-header';
    header.innerHTML =
      '<span class="fav-card-type">' + escapeHtml(entry.type) + '</span>' +
      '<span class="fav-card-title">' + escapeHtml(entry.title) + '</span>';

    const removeBtn = document.createElement('button');
    removeBtn.className = 'fav-remove-btn';
    removeBtn.textContent = '★';
    removeBtn.title = 'Aus Favoriten entfernen';
    removeBtn.addEventListener('click', () => toggleFavorite(id));
    header.appendChild(removeBtn);

    card.appendChild(header);

    if (entry.desc) {
      const desc = document.createElement('p');
      desc.className = 'fav-card-desc';
      desc.textContent = entry.desc;
      card.appendChild(desc);
    }

    const link = document.createElement('a');
    link.className = 'fav-card-link';
    link.href = '#' + entry.section;
    link.textContent = '→ Zum Original springen';
    card.appendChild(link);

    list.appendChild(card);
  });
}

function findFavoriteEntry(id) {
  // Eigene Snippets
  if (id.startsWith('my-')) {
    const sn = getSnippets().find(s => 'my-' + s.id === id);
    if (sn) return { type: 'Mein Snippet', title: sn.title, desc: sn.description, section: 'snippets' };
    return null;
  }

  // Commands
  const cmd = DATA.commands.find(c => 'cmd-' + c.id === id);
  if (cmd) return { type: 'Slash Command', title: cmd.name, desc: cmd.shortDesc, section: 'commands' };

  // Templates
  for (const cat of DATA.templateCategories) {
    const tpl = cat.templates.find(t => 'tpl-' + t.id === id);
    if (tpl) return { type: 'Prompt-Vorlage', title: tpl.title, desc: tpl.description, section: 'templates' };
  }

  // Workflow sub
  if (Array.isArray(DATA.workflows.sub)) {
    const wf = DATA.workflows.sub.find(w => 'wf-' + w.id === id);
    if (wf) return { type: 'Workflow', title: wf.title, desc: wf.description, section: 'workflows' };
  }

  // GitHub
  const gh = DATA.github.find(g => 'gh-' + g.id === id);
  if (gh) return { type: 'GitHub', title: gh.title, desc: gh.description, section: 'github' };

  // Token
  const tok = DATA.tokens.find(t => 'tok-' + t.id === id);
  if (tok) return { type: 'Token-Management', title: tok.title, desc: tok.description, section: 'tokens' };

  // VSCode
  const vs = DATA.vscode.find(v => 'vs-' + v.id === id);
  if (vs) return { type: 'VSCode', title: vs.title, desc: vs.description, section: 'vscode' };

  // Skills
  const sk = DATA.skills.find(s => 'sk-' + s.id === id);
  if (sk) return { type: 'Skill', title: sk.name, desc: sk.shortDesc, section: 'skills' };

  // Hooks
  const hk = DATA.hooks.find(h => 'hk-' + h.id === id);
  if (hk) return { type: 'Hook', title: hk.title, desc: hk.description, section: 'hooks' };

  return null;
}

/* ===== Render: Skills ===== */

function renderSkills() {
  const list = document.getElementById('skills-list');

  DATA.skills.forEach((skill, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchParts = [skill.name, skill.shortDesc, skill.description, skill.whenToUse || '', ...(skill.projectTypes || [])];
    if (skill.steps) skill.steps.forEach(s => searchParts.push(s.title, s.content));
    if (skill.tips) searchParts.push(...skill.tips);
    if (skill.example) searchParts.push(skill.example);
    item.dataset.text = searchParts.join(' ').toLowerCase();
    item.dataset.recentId = 'sk-' + skill.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="token-card-icon" aria-hidden="true">' + skill.icon + '</span>' +
      '<span class="accordion-name">' + escapeHtml(skill.name) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(skill.shortDesc) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('sk-' + skill.id, skill.name));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    const descLabel = document.createElement('div');
    descLabel.className = 'detail-label';
    descLabel.textContent = 'Beschreibung';
    const desc = document.createElement('p');
    desc.className = 'detail-desc';
    desc.textContent = skill.description;
    inner.appendChild(descLabel);
    inner.appendChild(desc);

    if (skill.usage) {
      const usageLabel = document.createElement('div');
      usageLabel.className = 'detail-label';
      usageLabel.textContent = 'Verwendung';
      inner.appendChild(usageLabel);
      inner.appendChild(makeCodeBlock(skill.usage));
    }

    if (skill.whenToUse) {
      const whenLabel = document.createElement('div');
      whenLabel.className = 'detail-label';
      whenLabel.textContent = 'Wann nutzen?';
      const whenText = document.createElement('p');
      whenText.className = 'detail-desc';
      whenText.textContent = skill.whenToUse;
      inner.appendChild(whenLabel);
      inner.appendChild(whenText);
    }

    if (skill.projectTypes && skill.projectTypes.length) {
      const ptLabel = document.createElement('div');
      ptLabel.className = 'detail-label';
      ptLabel.textContent = 'Geeignet für';
      const ptContainer = document.createElement('div');
      ptContainer.className = 'skill-badges';
      skill.projectTypes.forEach(pt => {
        const badge = document.createElement('span');
        badge.className = 'skill-badge';
        badge.textContent = pt;
        ptContainer.appendChild(badge);
      });
      inner.appendChild(ptLabel);
      inner.appendChild(ptContainer);
    }

    if (skill.steps && skill.steps.length) {
      const stepsLabel = document.createElement('div');
      stepsLabel.className = 'detail-label';
      stepsLabel.style.marginTop = '16px';
      stepsLabel.textContent = 'Schritte';
      inner.appendChild(stepsLabel);
      inner.appendChild(makeWorkflowSteps(skill.steps));
    }

    if (skill.tips && skill.tips.length) {
      const tipsLabel = document.createElement('div');
      tipsLabel.className = 'detail-label';
      tipsLabel.style.marginTop = '16px';
      tipsLabel.textContent = 'Tipps';
      inner.appendChild(tipsLabel);
      inner.appendChild(makeTipsList(skill.tips));
    }

    if (skill.example) {
      const exLabel = document.createElement('div');
      exLabel.className = 'detail-label';
      exLabel.style.marginTop = '16px';
      exLabel.textContent = 'Beispiel';
      inner.appendChild(exLabel);
      inner.appendChild(makeCodeBlock(skill.example));
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Render: Hooks ===== */

function renderHooks() {
  const list = document.getElementById('hooks-list');

  DATA.hooks.forEach((hook, i) => {
    const isFirst = i === 0;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.setAttribute('role', 'listitem');

    const searchParts = [hook.title, hook.description];
    if (hook.steps) hook.steps.forEach(s => searchParts.push(s.title, s.content));
    if (hook.tips) searchParts.push(...hook.tips);
    if (hook.codeExample) searchParts.push(hook.codeExample);
    item.dataset.text = searchParts.join(' ').toLowerCase();
    item.dataset.recentId = 'hk-' + hook.id;

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger' + (isFirst ? ' open' : '');
    trigger.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    trigger.innerHTML =
      '<span class="token-card-icon" aria-hidden="true">' + hook.icon + '</span>' +
      '<span class="accordion-title">' + escapeHtml(hook.title) + '</span>' +
      '<span class="accordion-short-desc">' + escapeHtml(hook.description) + '</span>' +
      '<span class="accordion-chevron" aria-hidden="true">▾</span>';
    trigger.appendChild(makeFavBtn('hk-' + hook.id, hook.title));

    const body = document.createElement('div');
    body.className = 'accordion-body' + (isFirst ? ' open' : '');
    const inner = document.createElement('div');

    if (hook.steps && hook.steps.length) {
      inner.appendChild(makeWorkflowSteps(hook.steps));
    }

    if (hook.codeExample) {
      const codeLabel = document.createElement('div');
      codeLabel.className = 'detail-label';
      codeLabel.style.marginTop = '16px';
      codeLabel.textContent = 'settings.json Beispiel';
      inner.appendChild(codeLabel);
      inner.appendChild(makeCodeBlock(hook.codeExample));
    }

    if (hook.tips && hook.tips.length) {
      const tipsLabel = document.createElement('div');
      tipsLabel.className = 'detail-label';
      tipsLabel.style.marginTop = '16px';
      tipsLabel.textContent = 'Tipps';
      inner.appendChild(tipsLabel);
      inner.appendChild(makeTipsList(hook.tips));
    }

    body.appendChild(inner);
    item.appendChild(trigger);
    item.appendChild(body);
    list.appendChild(item);
    setupAccordionItem(item);
  });
}

/* ===== Modal helpers ===== */

function openModal(el) {
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(el) {
  el.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== Zuletzt benutzt (Recents) ===== */

const RECENTS_KEY = 'claudeguide_recents';
const RECENTS_MAX = 12;

function getRecents() {
  try { return JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]'); }
  catch { return []; }
}

function saveRecents(ids) {
  localStorage.setItem(RECENTS_KEY, JSON.stringify(ids));
}

function recordRecent(id) {
  if (!id) return;
  let recents = getRecents().filter(r => r !== id);
  recents.unshift(id);
  if (recents.length > RECENTS_MAX) recents = recents.slice(0, RECENTS_MAX);
  saveRecents(recents);
  renderRecents();
}

function renderRecents() {
  const list = document.getElementById('recents-list');
  const empty = document.getElementById('recents-empty');
  if (!list) return;

  const resolved = getRecents()
    .map(id => ({ id, entry: findFavoriteEntry(id) }))
    .filter(x => x.entry);

  list.innerHTML = '';

  if (resolved.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  resolved.forEach(({ entry }) => {
    const card = document.createElement('div');
    card.className = 'fav-card';

    const header = document.createElement('div');
    header.className = 'fav-card-header';
    header.innerHTML =
      '<span class="fav-card-type">' + escapeHtml(entry.type) + '</span>' +
      '<span class="fav-card-title">' + escapeHtml(entry.title) + '</span>';
    card.appendChild(header);

    if (entry.desc) {
      const desc = document.createElement('p');
      desc.className = 'fav-card-desc';
      desc.textContent = entry.desc;
      card.appendChild(desc);
    }

    const link = document.createElement('a');
    link.className = 'fav-card-link';
    link.href = '#' + entry.section;
    link.textContent = '→ Zum Eintrag springen';
    card.appendChild(link);

    list.appendChild(card);
  });
}

/* ===== Meine Snippets (eigene Inhalte) ===== */

const SNIPPETS_KEY = 'claudeguide_snippets';

function getSnippets() {
  try { return JSON.parse(localStorage.getItem(SNIPPETS_KEY) || '[]'); }
  catch { return []; }
}

function saveSnippets(arr) {
  localStorage.setItem(SNIPPETS_KEY, JSON.stringify(arr));
}

function renderSnippets() {
  const list = document.getElementById('snippets-list');
  const empty = document.getElementById('snippets-empty');
  if (!list) return;

  const snippets = getSnippets();
  list.innerHTML = '';
  document.getElementById('snippets-search-empty').classList.remove('visible');

  if (snippets.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  snippets.forEach(sn => {
    const card = document.createElement('div');
    card.className = 'snippet-card';
    card.dataset.recentId = 'my-' + sn.id;
    card.dataset.text = [sn.title, sn.description, sn.body, ...(sn.tags || [])].join(' ').toLowerCase();

    const header = document.createElement('div');
    header.className = 'snippet-card-header';
    const title = document.createElement('span');
    title.className = 'snippet-card-title';
    title.textContent = sn.title;
    header.appendChild(title);

    const actions = document.createElement('div');
    actions.className = 'snippet-card-actions';
    actions.appendChild(makeFavBtn('my-' + sn.id, sn.title));

    const editBtn = document.createElement('button');
    editBtn.className = 'icon-btn';
    editBtn.textContent = '✏️ Bearbeiten';
    editBtn.addEventListener('click', () => openSnippetEditor(sn));
    actions.appendChild(editBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn icon-btn-danger';
    delBtn.textContent = '🗑 Löschen';
    delBtn.addEventListener('click', () => deleteSnippet(sn.id));
    actions.appendChild(delBtn);

    header.appendChild(actions);
    card.appendChild(header);

    if (sn.description) {
      const desc = document.createElement('p');
      desc.className = 'snippet-card-desc';
      desc.textContent = sn.description;
      card.appendChild(desc);
    }

    card.appendChild(makeCodeBlock(sn.body, '', 'my-' + sn.id));

    if (sn.tags && sn.tags.length) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'snippet-tags';
      sn.tags.forEach(t => {
        const tag = document.createElement('span');
        tag.className = 'snippet-tag';
        tag.textContent = t;
        tagsWrap.appendChild(tag);
      });
      card.appendChild(tagsWrap);
    }

    list.appendChild(card);
  });
}

function deleteSnippet(id) {
  if (!confirm('Dieses Snippet wirklich löschen?')) return;
  saveSnippets(getSnippets().filter(s => s.id !== id));
  saveFavorites(getFavorites().filter(f => f !== 'my-' + id));
  saveRecents(getRecents().filter(r => r !== 'my-' + id));
  renderSnippets();
  renderFavorites();
  renderRecents();
}

function openSnippetEditor(snippet) {
  const modal = document.getElementById('snippet-modal');
  const isEdit = !!snippet;
  const s = snippet || { id: '', title: '', description: '', body: '', tags: [] };

  modal.innerHTML = '';
  const dialog = document.createElement('div');
  dialog.className = 'modal';
  dialog.innerHTML =
    '<div class="modal-header">' +
      '<h3 class="modal-title" id="snippet-modal-title">' + (isEdit ? 'Snippet bearbeiten' : 'Neues Snippet') + '</h3>' +
      '<button class="modal-close" aria-label="Schließen">×</button>' +
    '</div>' +
    '<div class="modal-body">' +
      '<div class="form-field"><label for="sn-title">Titel</label><input id="sn-title" type="text" placeholder="z. B. Mein Review-Prompt"></div>' +
      '<div class="form-field"><label for="sn-desc">Beschreibung</label><input id="sn-desc" type="text" placeholder="Kurz: wofür ist das Snippet?"></div>' +
      '<div class="form-field"><label for="sn-body">Inhalt (Prompt / Befehl)</label><textarea id="sn-body" placeholder="Der Text, der kopiert werden soll …"></textarea></div>' +
      '<div class="form-field"><label for="sn-tags">Tags (kommagetrennt)</label><input id="sn-tags" type="text" placeholder="review, git, debugging"></div>' +
      '<div class="modal-actions">' +
        '<button class="btn" id="sn-cancel">Abbrechen</button>' +
        '<button class="btn btn-primary" id="sn-save">Speichern</button>' +
      '</div>' +
    '</div>';
  modal.appendChild(dialog);

  dialog.querySelector('#sn-title').value = s.title;
  dialog.querySelector('#sn-desc').value = s.description;
  dialog.querySelector('#sn-body').value = s.body;
  dialog.querySelector('#sn-tags').value = (s.tags || []).join(', ');

  const close = () => closeModal(modal);
  dialog.querySelector('.modal-close').addEventListener('click', close);
  dialog.querySelector('#sn-cancel').addEventListener('click', close);

  dialog.querySelector('#sn-save').addEventListener('click', () => {
    const title = dialog.querySelector('#sn-title').value.trim();
    const body = dialog.querySelector('#sn-body').value;
    if (!title || !body.trim()) {
      alert('Bitte Titel und Inhalt ausfüllen.');
      return;
    }
    const snippets = getSnippets();
    const data = {
      id: s.id || Date.now().toString(36),
      title,
      description: dialog.querySelector('#sn-desc').value.trim(),
      body,
      tags: dialog.querySelector('#sn-tags').value.split(',').map(t => t.trim()).filter(Boolean),
    };
    const idx = snippets.findIndex(x => x.id === data.id);
    if (idx === -1) snippets.push(data);
    else snippets[idx] = data;
    saveSnippets(snippets);
    close();
    renderSnippets();
    renderFavorites();
    renderRecents();
  });

  openModal(modal);
  setTimeout(() => dialog.querySelector('#sn-title').focus(), 50);
}

/* ===== Export / Import (Backup) ===== */

function exportData() {
  const data = {
    snippets: getSnippets(),
    favorites: getFavorites(),
    recents: getRecents(),
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'claude-anleitung-backup.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);

      if (Array.isArray(data.snippets)) {
        const map = {};
        getSnippets().forEach(s => { map[s.id] = s; });
        data.snippets.forEach(s => { if (s && s.id) map[s.id] = s; });
        saveSnippets(Object.values(map));
      }
      if (Array.isArray(data.favorites)) {
        saveFavorites(Array.from(new Set([...getFavorites(), ...data.favorites])));
      }
      if (Array.isArray(data.recents)) {
        saveRecents(Array.from(new Set([...data.recents, ...getRecents()])).slice(0, RECENTS_MAX));
      }

      renderSnippets();
      renderFavorites();
      renderRecents();
      alert('Import erfolgreich.');
    } catch {
      alert('Import fehlgeschlagen: Datei ist kein gültiges Backup.');
    }
  };
  reader.readAsText(file);
}

/* ===== Command-Palette (Strg+K) ===== */

function buildSearchIndex() {
  const idx = [];
  DATA.commands.forEach(c => idx.push({ id: 'cmd-' + c.id, type: 'Command', title: c.name, desc: c.shortDesc, copyText: c.syntax || c.name, section: 'commands' }));
  DATA.templateCategories.forEach(cat => cat.templates.forEach(t => idx.push({ id: 'tpl-' + t.id, type: 'Vorlage', title: t.title, desc: t.description, copyText: t.template, section: 'templates' })));
  if (DATA.workflows && DATA.workflows.sub) DATA.workflows.sub.forEach(w => idx.push({ id: 'wf-' + w.id, type: 'Workflow', title: w.title, desc: w.description, copyText: '', section: 'workflows' }));
  DATA.github.forEach(g => idx.push({ id: 'gh-' + g.id, type: 'GitHub', title: g.title, desc: g.description, copyText: (g.commands && g.commands[0]) || '', section: 'github' }));
  DATA.tokens.forEach(t => idx.push({ id: 'tok-' + t.id, type: 'Token', title: t.title, desc: t.description, copyText: '', section: 'tokens' }));
  DATA.vscode.forEach(v => idx.push({ id: 'vs-' + v.id, type: 'VSCode', title: v.title, desc: v.description, copyText: '', section: 'vscode' }));
  DATA.skills.forEach(s => idx.push({ id: 'sk-' + s.id, type: 'Skill', title: s.name, desc: s.shortDesc, copyText: s.usage || '', section: 'skills' }));
  DATA.hooks.forEach(h => idx.push({ id: 'hk-' + h.id, type: 'Hook', title: h.title, desc: h.description, copyText: h.codeExample || '', section: 'hooks' }));
  getSnippets().forEach(s => idx.push({ id: 'my-' + s.id, type: 'Mein Snippet', title: s.title, desc: s.description, copyText: s.body, section: 'snippets' }));
  return idx;
}

let paletteResults = [];
let paletteActive = 0;

function openPalette() {
  const modal = document.getElementById('palette-modal');
  modal.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'palette';
  box.innerHTML =
    '<input type="text" class="palette-input" placeholder="Suchen … (Enter kopiert + springt)" aria-label="Command-Palette Suche">' +
    '<div class="palette-results" id="palette-results"></div>' +
    '<div class="palette-hint"><span><kbd>↑</kbd><kbd>↓</kbd> Navigieren</span><span><kbd>Enter</kbd> Kopieren &amp; springen</span><span><kbd>Esc</kbd> Schließen</span></div>';
  modal.appendChild(box);

  const input = box.querySelector('.palette-input');
  const resultsEl = box.querySelector('#palette-results');
  const index = buildSearchIndex();

  function renderResults(q) {
    const query = q.toLowerCase().trim();
    paletteResults = query
      ? index.filter(it => (it.title + ' ' + it.desc).toLowerCase().includes(query)).slice(0, 30)
      : index.slice(0, 12);
    paletteActive = 0;
    resultsEl.innerHTML = '';

    if (paletteResults.length === 0) {
      resultsEl.innerHTML = '<div class="palette-empty">Nichts gefunden.</div>';
      return;
    }

    paletteResults.forEach((it, i) => {
      const row = document.createElement('div');
      row.className = 'palette-item' + (i === 0 ? ' active' : '');
      row.innerHTML =
        '<span class="palette-item-type">' + escapeHtml(it.type) + '</span>' +
        '<span class="palette-item-text">' +
          '<span class="palette-item-title">' + escapeHtml(it.title) + '</span>' +
          (it.desc ? '<span class="palette-item-desc">' + escapeHtml(it.desc) + '</span>' : '') +
        '</span>';
      row.addEventListener('click', () => choosePaletteItem(i));
      resultsEl.appendChild(row);
    });
  }

  function setActive(i) {
    const items = resultsEl.querySelectorAll('.palette-item');
    if (!items.length) return;
    paletteActive = (i + items.length) % items.length;
    items.forEach((el, n) => el.classList.toggle('active', n === paletteActive));
    items[paletteActive].scrollIntoView({ block: 'nearest' });
  }

  input.addEventListener('input', () => renderResults(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(paletteActive + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(paletteActive - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); choosePaletteItem(paletteActive); }
  });

  renderResults('');
  openModal(modal);
  setTimeout(() => input.focus(), 50);
}

function choosePaletteItem(i) {
  const it = paletteResults[i];
  if (!it) return;
  recordRecent(it.id);
  if (it.copyText) navigator.clipboard.writeText(it.copyText).catch(() => {});
  closeModal(document.getElementById('palette-modal'));
  location.hash = it.section;
}

/* ===== Snippets-/Backup-/Modal-UI verdrahten ===== */

function setupSnippetsUI() {
  document.getElementById('snippet-new-btn').addEventListener('click', () => openSnippetEditor(null));
  document.getElementById('snippet-export-btn').addEventListener('click', exportData);

  const importInput = document.getElementById('snippet-import-input');
  document.getElementById('snippet-import-btn').addEventListener('click', () => importInput.click());
  importInput.addEventListener('change', () => {
    if (importInput.files && importInput.files[0]) importData(importInput.files[0]);
    importInput.value = '';
  });

  // Klick auf den Backdrop schließt das jeweilige Modal
  ['snippet-modal', 'palette-modal'].forEach(idv => {
    const m = document.getElementById(idv);
    m.addEventListener('click', (e) => { if (e.target === m) closeModal(m); });
  });
}

/* ===== Keyboard Shortcuts ===== */

function setupKeyboardShortcuts() {
  const searchInput = document.getElementById('search');
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';

    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openPalette();
    }

    if (e.key === '/' && !isTyping) {
      e.preventDefault();
      searchInput.focus();
    }

    if (e.key === 'Escape') {
      const openModals = document.querySelectorAll('.modal-backdrop.open');
      if (openModals.length) {
        openModals.forEach(m => closeModal(m));
      } else if (document.activeElement === searchInput) {
        searchInput.blur();
      }
    }
  });
}

/* ===== Scroll-to-top Button ===== */

function setupScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== Active Nav Highlight via IntersectionObserver ===== */

function setupNavHighlight() {
  const sections = document.querySelectorAll('.content-section');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector('.nav-link[data-section="' + entry.target.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-10% 0px -75% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));

  // Close mobile sidebar on nav click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });
}

/* ===== Init ===== */

document.addEventListener('DOMContentLoaded', () => {
  renderCommands();
  renderTemplates();
  renderWorkflows();
  renderGithub();
  renderTokens();
  renderVscode();
  renderSkills();
  renderHooks();
  renderSnippets();
  renderFavorites();
  renderRecents();
  setupSnippetsUI();
  setupSearch();
  setupNavHighlight();
  setupKeyboardShortcuts();
  setupScrollToTop();
});
