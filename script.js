let tasks = [];
let count = 0;

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  count++;
  tasks.push({ id: count, name: task, status: "Pending" });

  taskInput.value = "";
  displayTasks();
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    taskList.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${task.name}</td>
        <td>${task.status}</td>
        <td>
          <span onclick="markDone(${task.id})" style="color:green;cursor:pointer;">✔</span> 
          <span onclick="deleteTask(${task.id})" class="action-btn">✖</span>
        </td>
      </tr>
    `;
  });
}

function markDone(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status = "Done";
  }
  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  displayTasks();
}