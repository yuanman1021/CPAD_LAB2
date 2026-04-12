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
  currentEditId = null;
}