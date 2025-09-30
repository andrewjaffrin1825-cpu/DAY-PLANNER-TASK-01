function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskTime = document.getElementById('taskTime');
  const taskList = document.getElementById('taskList');

  if (taskInput.value.trim() === '') {
    alert('Please enter a task!');
    return;
  }

  const task = {
    text: taskInput.value,
    time: taskTime.value || 'No time set',
    completed: false,
    id: Date.now() // Unique ID for each task
  };

  // Add task to local storage
  saveTask(task);

  // Create task element
  createTaskElement(task, taskList);

  // Clear inputs
  taskInput.value = '';
  taskTime.value = '';
}

function toggleTask(checkbox, taskId) {
  const taskText = checkbox.nextElementSibling;
  taskText.classList.toggle('completed');

  // Update task completion status in local storage
  updateTaskStatus(taskId, checkbox.checked);
}

function createTaskElement(task, taskList) {
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task-item';
  taskDiv.dataset.id = task.id; // Store task ID for reference

  const taskContent = document.createElement('div');
  taskContent.className = 'task-content';
  taskContent.innerHTML = `
    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(this, ${task.id})">
    <span class="${task.completed ? 'completed' : ''}">
      ${task.time} - ${task.text}
    </span>
  `;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.innerText = 'Delete';
  deleteButton.onclick = () => {
    taskDiv.remove();
    deleteTask(task.id); // Remove from local storage
  };

  taskDiv.appendChild(taskContent);
  taskDiv.appendChild(deleteButton);
  taskList.appendChild(taskDiv);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskStatus(taskId, completed) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.map(task => 
    task.id === taskId ? { ...task, completed } : task
  );
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function deleteTask(taskId) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(task => task.id !== taskId);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const taskList = document.getElementById('taskList');
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTaskElement(task, taskList));
}

// Load tasks when the page loads
document.addEventListener('DOMContentLoaded', loadTasks);