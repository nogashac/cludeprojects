const STORAGE_KEY = 'todos';

let todos = load();
let filter = 'all';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');
const clearBtn = document.getElementById('clear-completed');
const footer = document.getElementById('footer');
const filterBtns = document.querySelectorAll('.filter-btn');

// --- State helpers ---

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function addTodo(text) {
  todos.push({ id: Date.now(), text, completed: false });
  save();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.completed = !todo.completed;
  save();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  save();
}

function filteredTodos() {
  if (filter === 'active') return todos.filter(t => !t.completed);
  if (filter === 'completed') return todos.filter(t => t.completed);
  return todos;
}

// --- Render ---

function render() {
  const visible = filteredTodos();

  list.innerHTML = '';
  visible.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.id = `todo-${todo.id}`;
    checkbox.addEventListener('change', () => {
      toggleTodo(todo.id);
      render();
    });

    const label = document.createElement('label');
    label.htmlFor = `todo-${todo.id}`;
    label.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.setAttribute('aria-label', 'Delete todo');
    deleteBtn.addEventListener('click', () => {
      deleteTodo(todo.id);
      render();
    });

    li.append(checkbox, label, deleteBtn);
    list.appendChild(li);
  });

  const activeCount = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;

  const hasCompleted = todos.some(t => t.completed);
  clearBtn.style.visibility = hasCompleted ? 'visible' : 'hidden';

  footer.classList.toggle('hidden', todos.length === 0);
}

// --- Events ---

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = '';
  render();
});

clearBtn.addEventListener('click', () => {
  clearCompleted();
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

// --- Init ---
render();
