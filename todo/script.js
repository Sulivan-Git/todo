const form = document.getElementById('task-form');
const list = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('#filter-section button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(filter = 'all') {
  list.innerHTML = '';
  tasks
    .filter(t => filter === 'all' ||
                 (filter === 'pending' && !t.done) ||
                 (filter === 'done' && t.done))
    .forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `task ${task.done ? 'done' : ''}`;
      li.innerHTML = `
        <span>${task.title} - ${task.description}</span>
        <div>
          <button onclick="toggleTask(${index})">✔️</button>
          <button onclick="deleteTask(${index})">🗑️</button>
        </div>
      `;
      list.appendChild(li);
    });
}

function addTask(title, description) {
  tasks.push({ title, description, done: false });
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  if (confirm('Deseja excluir esta tarefa?')) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  addTask(title, description);
  form.reset();
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => renderTasks(btn.dataset.filter));
});

renderTasks();