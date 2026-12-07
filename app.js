const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');
const count = document.getElementById('count');
const empty = document.getElementById('empty');

let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(task => typeof task === 'string' && task.trim() !== '');
  }
} catch (error) {
  // If stored data is missing or invalid, start with an empty task list.
  tasks = [];
}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete task: ${task}`);
    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted.';
      message.classList.remove('error');
    });

    row.append(taskText, deleteButton);
    list.append(row);
  });

  count.textContent = String(tasks.length);
  empty.hidden = tasks.length > 0;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const task = input.value.trim();

  if (!task) {
    message.textContent = 'Please enter a task before adding it.';
    message.classList.add('error');
    input.focus();
    return;
  }

  tasks.push(task);
  save();
  render();
  input.value = '';
  message.textContent = 'Task added and saved in this browser.';
  message.classList.remove('error');
  input.focus();
});

render();
