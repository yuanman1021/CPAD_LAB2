console.log("Task Manager loaded");

let tasks = [];
let nextTaskId = 1;
let currentEditId = null;
let currentColumn = null;

//use JS to control HTML elements
const taskCounter = document.getElementById("taskCounter");
const priorityFilter = document.getElementById("priorityFilter");

const todoList = document.getElementById("todoList");
const inprogressList = document.getElementById("inprogressList");
const doneList = document.getElementById("doneList");

const taskModal = document.getElementById("taskModal");
const modalTitle = document.getElementById("modalTitle");

const taskTitleInput = document.getElementById("taskTitle");
const taskDescriptionInput = document.getElementById("taskDescription");
const taskPriorityInput = document.getElementById("taskPriority");
const taskDueDateInput = document.getElementById("taskDueDate");
const taskStatusInput = document.getElementById("taskStatus");

const saveTaskBtn = document.getElementById("saveTaskBtn");
const cancelTaskBtn = document.getElementById("cancelTaskBtn");

const addTaskButtons = document.querySelectorAll(".add-task-btn");
const clearDoneBtn = document.getElementById("clearDoneBtn");

function updateTaskCounter() {
  const count = tasks.length;
  taskCounter.textContent = count === 1 ? "1 Task" : count + " Tasks";
}

function openModal() {
  taskModal.classList.remove("hidden");
}

function closeModal() {
  taskModal.classList.add("hidden");
  taskTitleInput.value = "";
  taskDescriptionInput.value = "";
  taskPriorityInput.value = "high";
  taskDueDateInput.value = "";
  taskStatusInput.value = "todo";
  currentEditId = null;
}

function createTaskCard(taskObj) {
  const li = document.createElement("li");
  li.setAttribute("data-id", taskObj.id);
  li.classList.add("task-card");

  const titleSpan = document.createElement("span");
  titleSpan.classList.add("task-title");
  titleSpan.textContent = taskObj.title;

  const descP = document.createElement("p");
  descP.classList.add("task-desc");
  descP.textContent = taskObj.description;

  const priorityBadge = document.createElement("span");
  priorityBadge.classList.add("priority-badge");
  priorityBadge.classList.add(taskObj.priority);
  priorityBadge.textContent = taskObj.priority;

  const dueDateP = document.createElement("p");
  dueDateP.classList.add("task-date");
  dueDateP.textContent = "Due: " + taskObj.dueDate;

  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("task-actions");

  const editBtn = document.createElement("button");
  editBtn.setAttribute("data-action", "edit");
  editBtn.setAttribute("data-id", taskObj.id);
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("data-action", "delete");
  deleteBtn.setAttribute("data-id", taskObj.id);
  deleteBtn.textContent = "Delete";

  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(titleSpan);
  li.appendChild(descP);
  li.appendChild(priorityBadge);
  li.appendChild(dueDateP);
  li.appendChild(actionsDiv);

  return li;
}

function addTask(columnId, taskObj) {
  tasks.push(taskObj);

  const card = createTaskCard(taskObj);

  if (columnId === "todo") {
    todoList.appendChild(card);
  } else if (columnId === "inprogress") {
    inprogressList.appendChild(card);
  } else if (columnId === "done") {
    doneList.appendChild(card);
  }

  updateTaskCounter();
  applyPriorityFilter();
}

function deleteTask(taskId) {
  const card = document.querySelector('[data-id="' + taskId + '"]');

  if (!card) {
    return;
  }

  card.classList.add("fade-out");

  card.addEventListener("animationend", function () {
    card.remove();
  });

  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  updateTaskCounter();
  applyPriorityFilter();
}

function editTask(taskId) {
  const found = tasks.find(function (task) {
    return task.id === taskId;
  });

  if (!found) {
    return;
  }

  currentEditId = taskId;
  currentColumn = found.column;

  modalTitle.textContent = "Edit Task";
  taskTitleInput.value = found.title;
  taskDescriptionInput.value = found.description;
  taskPriorityInput.value = found.priority;
  taskDueDateInput.value = found.dueDate;
  taskStatusInput.value = found.column;

  openModal();
}

function updateTask(taskId, updatedData) {
  const found = tasks.find(function (task) {
    return task.id === taskId;
  });

  if (!found) {
    return;
  }

  const oldColumn = found.column;

  found.title = updatedData.title;
  found.description = updatedData.description;
  found.priority = updatedData.priority;
  found.dueDate = updatedData.dueDate;
  found.column = updatedData.column;

  refreshColumn(oldColumn);

  if (oldColumn !== found.column) {
    refreshColumn(found.column);
  }

  updateTaskCounter();
  applyPriorityFilter();
}

function refreshColumn(columnId) {
  let listElement;

  if (columnId === "todo") {
    listElement = todoList;
  } else if (columnId === "inprogress") {
    listElement = inprogressList;
  } else if (columnId === "done") {
    listElement = doneList;
  }

  while (listElement.firstChild) {
    listElement.removeChild(listElement.firstChild);
  }

  tasks.forEach(function (task) {
    if (task.column === columnId) {
      const card = createTaskCard(task);
      listElement.appendChild(card);
    }
  });

  applyPriorityFilter();
}

function addSampleTasks() {
  if (tasks.length > 0) {
    return; // prevent duplicate if called again
  }

  const sampleTasks = [
    {
      id: nextTaskId++,
      title: "Finish Assignment",
      description: "Complete Lab 2 before deadline",
      priority: "high",
      dueDate: "2026-04-15",
      column: "todo"
    },
    {
      id: nextTaskId++,
      title: "Study JavaScript",
      description: "Review DOM manipulation",
      priority: "medium",
      dueDate: "2026-04-18",
      column: "todo"
    },
    {
      id: nextTaskId++,
      title: "Build UI",
      description: "Design task board layout",
      priority: "low",
      dueDate: "2026-04-20",
      column: "inprogress"
    },
    {
      id: nextTaskId++,
      title: "Setup Project",
      description: "Create HTML, CSS, JS files",
      priority: "low",
      dueDate: "2026-04-10",
      column: "done"
    }
  ];

  sampleTasks.forEach(function (task) {
    addTask(task.column, task);
  });
}

saveTaskBtn.addEventListener("click", function () {
  const title = taskTitleInput.value.trim();
  const description = taskDescriptionInput.value.trim();
  const priority = taskPriorityInput.value;
  const dueDate = taskDueDateInput.value;
  const status = taskStatusInput.value;

  if (title === "") {
    alert("Task title cannot be empty.");
    return;
  }

  if (currentEditId !== null) {
    updateTask(currentEditId, {
      title: title,
      description: description,
      priority: priority,
      dueDate: dueDate,
      column: status
    });
  } else {
    const newTask = {
      id: nextTaskId++,
      title: title,
      description: description,
      priority: priority,
      dueDate: dueDate,
      column: status
    };

    addTask(status, newTask);
  }

  closeModal();
});

cancelTaskBtn.addEventListener("click", function () {
  closeModal();
});

addTaskButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentColumn = button.getAttribute("data-column");
    currentEditId = null;
    modalTitle.textContent = "Add Task";
    taskStatusInput.value = currentColumn;
    openModal();
  });
});

function handleTaskListClick(event) {
  const action = event.target.getAttribute("data-action");
  const idStr = event.target.getAttribute("data-id");

  if (!action || !idStr) {
    return;
  }

  const taskId = parseInt(idStr, 10);

  if (action === "delete") {
    deleteTask(taskId);
  }

  if (action === "edit") {
    editTask(taskId);
  }
}

todoList.addEventListener("click", handleTaskListClick);
inprogressList.addEventListener("click", handleTaskListClick);
doneList.addEventListener("click", handleTaskListClick);

todoList.addEventListener("dblclick", handleTitleDoubleClick);
inprogressList.addEventListener("dblclick", handleTitleDoubleClick);
doneList.addEventListener("dblclick", handleTitleDoubleClick);

function handleTitleDoubleClick(event) {
  const titleEl = event.target;

  if (!titleEl.classList.contains("task-title")) {
    return;
  }

  const card = titleEl.closest(".task-card");
  if (!card) {
    return;
  }

  const idStr = card.getAttribute("data-id");
  const taskId = parseInt(idStr, 10);

  const input = document.createElement("input");
  input.type = "text";
  input.value = titleEl.textContent;
  input.classList.add("inline-edit-input");

  card.replaceChild(input, titleEl);
  input.focus();
  input.select();

  function commitEdit() {
    const newTitle = input.value.trim();
    const found = tasks.find(function (task) {
      return task.id === taskId;
    });

    if (!found) {
      return;
    }

    if (newTitle !== "") {
      found.title = newTitle;
    }

    refreshColumn(found.column);
  }

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      commitEdit();
    }
  });

  input.addEventListener("blur", function () {
    commitEdit();
  });
}

function applyPriorityFilter() {
  const selected = priorityFilter.value;

  const allCards = document.querySelectorAll(".task-card");

  allCards.forEach(function (card) {
    const idStr = card.getAttribute("data-id");
    const taskId = parseInt(idStr, 10);

    const found = tasks.find(function (task) {
      return task.id === taskId;
    });

    if (!found) {
      return;
    }

    const shouldHide = selected !== "all" && found.priority !== selected;
    card.classList.toggle("is-hidden", shouldHide);
  });
}

priorityFilter.addEventListener("change", applyPriorityFilter);

function clearDoneTasks() {
  const doneTasks = tasks.filter(function (task) {
    return task.column === "done";
  });

  doneTasks.forEach(function (task, index) {
    const card = doneList.querySelector('[data-id="' + task.id + '"]');

    if (!card) {
      return;
    }

    setTimeout(function () {
      card.classList.add("fade-out");

      card.addEventListener("animationend", function () {
        card.remove();
      });
    }, index * 100);
  });

  tasks = tasks.filter(function (task) {
    return task.column !== "done";
  });

  setTimeout(function () {
    updateTaskCounter();
  }, doneTasks.length * 100 + 350);
}

clearDoneBtn.addEventListener("click", clearDoneTasks);
addSampleTasks();