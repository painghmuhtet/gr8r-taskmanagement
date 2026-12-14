const STORAGE_KEY = 'gr8r_tasks_v1';

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: '1', title: 'Review project requirements', priority: 'High', dueDate: '', status: 'todo' },
  { id: '2', title: 'Configure Cloudflare Pages deployment', priority: 'Medium', dueDate: '', status: 'inprogress' },
  { id: '3', title: 'Initialize GitHub repository', priority: 'Low', dueDate: '', status: 'done' }
];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function addTask(title, priority, dueDate) {
  tasks.unshift({
    id: Date.now().toString(),
    title,
    priority,
    dueDate,
    status: 'todo'
  });
  saveTasks();
}

function moveTask(id, nextStatus) {
  tasks = tasks.map(t => (t.id === id ? { ...t, status: nextStatus } : t));
  saveTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
}

function priorityBadge(priority) {
  if (priority === 'High') return 'bg-rose-100 text-rose-700';
  if (priority === 'Medium') return 'bg-amber-100 text-amber-700';
  return 'bg-slate-100 text-slate-600';
}

function render() {
  const columns = {
    todo: document.getElementById('list-todo'),
    inprogress: document.getElementById('list-inprogress'),
    done: document.getElementById('list-done')
  };

  Object.values(columns).forEach(el => (el.innerHTML = ''));

  const counts = { todo: 0, inprogress: 0, done: 0 };

  tasks.forEach(task => {
    counts[task.status]++;
    const card = document.createElement('div');
    card.className = 'bg-white p-3.5 rounded-lg shadow-sm border border-slate-200 space-y-2.5';

    const nextActions = [];
    if (task.status !== 'todo') {
      nextActions.push(`<button onclick="moveTask('${task.id}', 'todo')" class="text-[11px] text-slate-600 hover:underline">To Do</button>`);
    }
    if (task.status !== 'inprogress') {
      nextActions.push(`<button onclick="moveTask('${task.id}', 'inprogress')" class="text-[11px] text-amber-700 hover:underline">In Progress</button>`);
    }
    if (task.status !== 'done') {
      nextActions.push(`<button onclick="moveTask('${task.id}', 'done')" class="text-[11px] text-emerald-700 hover:underline">Done</button>`);
    }

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <p class="text-sm font-medium text-slate-800 ${task.status === 'done' ? 'line-through text-slate-400' : ''}">${task.title}</p>
        <button onclick="deleteTask('${task.id}')" class="text-xs text-slate-400 hover:text-rose-600" title="Delete">✕</button>
      </div>
      <div class="flex items-center justify-between text-xs">
        <span class="px-2 py-0.5 rounded font-medium ${priorityBadge(task.priority)}">${task.priority}</span>
        ${task.dueDate ? `<span class="text-slate-400">Due: ${task.dueDate}</span>` : ''}
      </div>
      <div class="pt-2 border-t border-slate-100 flex items-center gap-3">
        ${nextActions.join('<span class="text-slate-300">•</span>')}
      </div>
    `;
    columns[task.status].appendChild(card);
  });

  document.getElementById('count-todo').textContent = counts.todo;
  document.getElementById('count-inprogress').textContent = counts.inprogress;
  document.getElementById('count-done').textContent = counts.done;
}

document.getElementById('taskForm').addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value.trim();
  const priority = document.getElementById('taskPriority').value;
  const dueDate = document.getElementById('taskDueDate').value;
  if (!title) return;
  addTask(title, priority, dueDate);
  e.target.reset();
});

document.getElementById('clearCompletedBtn').addEventListener('click', () => {
  tasks = tasks.filter(t => t.status !== 'done');
  saveTasks();
});

render();
