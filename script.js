const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Завантаження задач з localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

// Додавання задачі
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  const newTask = { text, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = '';
});

// Збереження задач у localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Відображення списку задач
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = task.text;

    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Виконано';
    completeBtn.className = 'complete-btn';
    completeBtn.addEventListener('click', () => toggleComplete(index));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Видалити';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Позначення задачі як виконаної
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Видалення задачі
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}