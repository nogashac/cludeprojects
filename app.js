// UI layer — depends on todo-core.js being loaded first.

const STORAGE_KEY = 'todos';
const THEME_KEY   = 'theme';
const API_BASE    = 'http://localhost:4000/api';

// --- State ---
let todos     = [];
let filter    = 'all';
let activeTag = null;
let dragSrcId = null;

// --- DOM refs ---
const form        = document.getElementById('todo-form');
const todoInput   = document.getElementById('todo-input');
const dueInput    = document.getElementById('due-input');
const tagsInput   = document.getElementById('tags-input');
const list        = document.getElementById('todo-list');
const itemsLeft   = document.getElementById('items-left');
const clearBtn    = document.getElementById('clear-completed');
const footer      = document.getElementById('footer');
const filterBtns  = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
const tagFilters  = document.getElementById('tag-filters');

// --- Storage (server with localStorage fallback) ---

async function loadTodos() {
  try {
    const res = await fetch(`${API_BASE}/todos`, { signal: AbortSignal.timeout(1500) });
    if (res.ok) return await res.json();
  } catch {}
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

async function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  try {
    await fetch(`${API_BASE}/todos`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todos),
      signal: AbortSignal.timeout(1500)
    });
  } catch {}
}

// --- Render helpers ---

function renderTagFilters() {
  tagFilters.innerHTML = '';
  getAllTags(todos).forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-filter-btn' + (activeTag === tag ? ' active' : '');
    btn.textContent = `#${tag}`;
    btn.addEventListener('click', () => {
      activeTag = activeTag === tag ? null : tag;
      render();
    });
    tagFilters.appendChild(btn);
  });
}

function makeEditableLabel(todo) {
  const label = document.createElement('label');
  label.htmlFor = `todo-${todo.id}`;
  label.textContent = todo.text;
  label.title = 'Double-click to edit';

  label.addEventListener('dblclick', () => {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'edit-input';
    inp.value = todo.text;
    label.replaceWith(inp);
    inp.focus();
    inp.select();

    const commit = () => {
      todos = editTodo(todos, todo.id, inp.value);
      save();
      render();
    };
    const cancel = () => render();

    inp.addEventListener('blur', commit);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter')  { inp.removeEventListener('blur', commit); commit(); }
      if (e.key === 'Escape') { inp.removeEventListener('blur', commit); cancel(); }
    });
  });

  return label;
}

function makeTodoItem(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.completed ? ' completed' : '');
  li.dataset.id = todo.id;
  li.draggable = true;

  // Drag-and-drop
  li.addEventListener('dragstart', e => {
    dragSrcId = todo.id;
    li.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  li.addEventListener('dragend', () => {
    li.classList.remove('dragging');
    document.querySelectorAll('.todo-item').forEach(el => el.classList.remove('drag-over'));
  });
  li.addEventListener('dragover', e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    document.querySelectorAll('.todo-item').forEach(el => el.classList.remove('drag-over'));
    li.classList.add('drag-over');
  });
  li.addEventListener('drop', e => {
    e.preventDefault();
    if (dragSrcId != null && dragSrcId !== todo.id) {
      todos = reorderTodos(todos, dragSrcId, todo.id);
      save();
      render();
    }
  });

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.id = `todo-${todo.id}`;
  checkbox.addEventListener('change', () => {
    todos = toggleTodo(todos, todo.id);
    save();
    render();
  });

  // Content area
  const content = document.createElement('div');
  content.className = 'todo-content';
  content.appendChild(makeEditableLabel(todo));

  if (todo.dueDate) {
    const due = document.createElement('span');
    due.className = 'due-date' + (!todo.completed && isOverdue(todo.dueDate) ? ' overdue' : '');
    due.textContent = formatDate(todo.dueDate);
    content.appendChild(due);
  }

  if (todo.tags && todo.tags.length > 0) {
    const tagRow = document.createElement('div');
    tagRow.className = 'tag-row';
    todo.tags.forEach(tag => {
      const pill = document.createElement('span');
      pill.className = 'tag-pill' + (activeTag === tag ? ' active' : '');
      pill.textContent = `#${tag}`;
      pill.addEventListener('click', () => {
        activeTag = activeTag === tag ? null : tag;
        render();
      });
      tagRow.appendChild(pill);
    });
    content.appendChild(tagRow);
  }

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', 'Delete todo');
  deleteBtn.addEventListener('click', () => {
    li.classList.add('removing');
    li.addEventListener('animationend', () => {
      todos = deleteTodo(todos, todo.id);
      save();
      render();
    }, { once: true });
  });

  li.append(checkbox, content, deleteBtn);
  return li;
}

function makeEmptyState() {
  const li = document.createElement('li');
  li.className = 'empty-state';
  li.innerHTML = `
    <svg viewBox="0 0 120 120" width="72" height="72" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.18"/>
      <path d="M38 62 L53 77 L82 44" fill="none" stroke="currentColor"
            stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.25"/>
    </svg>
    <p>Nothing here.<br><small>Add a todo above to get started.</small></p>
  `;
  return li;
}

// --- Main render ---

function render() {
  const visible = filterTodos(todos, filter, activeTag);

  list.innerHTML = '';
  if (visible.length === 0) {
    list.appendChild(makeEmptyState());
  } else {
    visible.forEach(todo => list.appendChild(makeTodoItem(todo)));
  }

  renderTagFilters();

  const n = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${n} item${n !== 1 ? 's' : ''} left`;
  clearBtn.style.visibility = todos.some(t => t.completed) ? 'visible' : 'hidden';
  footer.classList.toggle('hidden', todos.length === 0);
}

// --- Theme ---

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
  const saved     = localStorage.getItem(THEME_KEY);
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(saved || preferred);
}

// --- Events ---

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  todos = addTodo(todos, text, dueInput.value, parseTags(tagsInput.value));
  save();
  todoInput.value = '';
  dueInput.value  = '';
  tagsInput.value = '';
  render();
});

clearBtn.addEventListener('click', () => {
  todos = clearCompleted(todos);
  save();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

themeToggle.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

// Keyboard shortcut: '/' focuses the add-todo input
document.addEventListener('keydown', e => {
  if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    todoInput.focus();
  }
});

// --- Init ---

async function init() {
  initTheme();
  todos = ensureOrder(await loadTodos());
  render();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

init();
