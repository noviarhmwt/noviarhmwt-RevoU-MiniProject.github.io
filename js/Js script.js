const taskInput = document.getElementById("task");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("add");
const taskList = document.getElementById("task-list");
const deleteAllBtn = document.getElementById("delete-all");
const filterBtn = document.getElementById("filter");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td>${task.status ? "Done" : "Pending"}</td>
      <td>
        <button class="edit" onclick="toggleStatus(${index})">Edit</button>
        <button class="delete" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    taskList.appendChild(tr);
  });
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = dateInput.value;
  if (text === "" || date === "") {
    alert("Please enter task and date!");
    return;
  }
  tasks.push({ text, date, status: false });
  renderTasks();
  taskInput.value = "";
  dateInput.value = "";
});

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleStatus(index) {
  tasks[index].status = !tasks[index].status;
  renderTasks();
}

deleteAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

filterBtn.addEventListener('click', () => {
  const today = new Date().toISOString().split('T')[0];
  const filtered = tasks.filter(t => t.date === today);
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    taskList.innerHTML = '<tr><td colspan="4" class="empty">No task for today</td></tr>';
  } else {
    filtered.forEach((task, index) => {
    });
  }
});

renderTasks();
