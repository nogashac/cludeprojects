// Pure state functions — no DOM dependencies. Used by app.js and tests/.

function addTodo(todos, text, dueDate, tags) {
  const maxOrder = todos.reduce((max, t) => Math.max(max, t.order || 0), 0);
  return [...todos, {
    id: Date.now(),
    text,
    completed: false,
    dueDate: dueDate || '',
    tags: tags || [],
    order: maxOrder + 1
  }];
}

function toggleTodo(todos, id) {
  return todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
}

function deleteTodo(todos, id) {
  return todos.filter(t => t.id !== id);
}

function editTodo(todos, id, newText) {
  if (!newText.trim()) return todos;
  return todos.map(t => t.id === id ? { ...t, text: newText.trim() } : t);
}

function clearCompleted(todos) {
  return todos.filter(t => !t.completed);
}

function reorderTodos(todos, fromId, toId) {
  const from = todos.find(t => t.id === fromId);
  const to   = todos.find(t => t.id === toId);
  if (!from || !to || fromId === toId) return todos;
  return todos.map(t => {
    if (t.id === fromId) return { ...t, order: to.order };
    if (t.id === toId)   return { ...t, order: from.order };
    return t;
  });
}

function filterTodos(todos, filter, activeTag) {
  let result = [...todos].sort((a, b) => (a.order || 0) - (b.order || 0));
  if (filter === 'active')    result = result.filter(t => !t.completed);
  if (filter === 'completed') result = result.filter(t => t.completed);
  if (activeTag)              result = result.filter(t => (t.tags || []).includes(activeTag));
  return result;
}

function getAllTags(todos) {
  const tags = new Set();
  todos.forEach(t => (t.tags || []).forEach(tag => tags.add(tag)));
  return [...tags].sort();
}

function isOverdue(dueDate) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

function formatDate(dueDate) {
  if (!dueDate) return '';
  return new Date(dueDate + 'T00:00:00').toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

function parseTags(str) {
  return str.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
}

function ensureOrder(todos) {
  return todos.map((t, i) => t.order !== undefined ? t : { ...t, order: i });
}
