// 1. Data Types & Variables

const studentInfo = {
  id: "NA-41B2C5",
  name: "MD. Nasimujjaman Piyas",
  birthMonth: (JUly = 7),
  favoriteColor: "Yellow, Fallow, Cyan",
};

console.log(studentInfo);

// 2. Objects & Data Management

let taskArr = [];

class Task {
  constructor(
    studentId,
    title,
    description,
    priority = 3,
    dueDate,
    category,
    completed
  ) {
    this.id = studentId + " " + Date.now();
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.dueDate = dueDate;
    this.category = category;
    this.completed = completed;
    this.createdDate = new Date();
  }
}

const taskObject = new Task(
  "NA-41B2C5",
  "Personal Task Manager",
  "NA-41B2C5",
  1,
  "1996-7-27",
  "Nonacademy Web Devlopment MERN Stuck",
  true,
  new Date()
);

taskArr.push(taskObject);

const taskObject2 = new Task(
  "NA-41B2C5",
  "Personal Task Manager-2",
  "NA-41B2C6",
  2,
  "2025-8-28",
  "Nonacademy Web Devlopment MERN Stuck",
  true,
  new Date()
);

taskArr.push(taskObject2);

const taskObject3 = new Task(
  "NA-41B2C7",
  "Personal Task Manager-3",
  "NA-41B2C5",
  3,
  "2025-9-29",
  "Nonacademy Web Devlopment MERN Stuck",
  false,
  new Date()
);

taskArr.push(taskObject3);

// 3. Functions

function createTask(title, description, dueDate, category) {
  const taskObject = new Task(title, description, dueDate, category);
  return taskObject;
}

console.log(
  createTask(
    (title = "Personal Task Manager"),
    (description = "NA-41B2C5"),
    (dueDate = "2025-7-27"),
    (category = "Nonacademy Web Devlopment MERN Stuck")
  )
);

function displayTasks(filterBy) {
  for (let index = 0; index <= taskArr.length; index++) {
    console.log("displayTasks", taskArr);
    return taskArr;
  }
}

console.log("displayTasks", displayTasks(taskArr));

function deleteTask(taskId) {
  const deleteFilter = taskArr.filter((task) => {
    return task.id !== taskId;
  });
  taskArr === deleteFilter;
}

deleteTask(taskArr[1].id);

let calculateTasksPercentage = (taskArr) => {
  let esensialTrue = true;
  let esensialFalse = false;
  let total = Boolean();
  for (let index = 0; index < taskArr.length; index++) {
    if (taskArr[index].completed) {
      esensialTrue += taskArr[index].completed;
    } else {
      esensialFalse += taskArr[index].completed;
    }
    total += taskArr[index].completed;
  }
  console.log("True Persen", (esensialTrue / total) * 100 + "%");
  console.log("False Persent", (esensialFalse / total) * 100 + "%");
};

calculateTasksPercentage(taskArr);

// 4. Loops

function yourBirthMonth(monthNumber) {
  for (let index = 0; index < taskArr.length; index++) {
    let dueDateA = taskArr[index].dueDate;
    let dueMonth = new Date(dueDateA).getMonth() + 1;
    if (dueMonth == monthNumber) {
      console.log(taskArr[index]);
    }
  }
}

yourBirthMonth(7);

// 5. Promises

function saveTasksToStorage(params) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Task Save To Storage");
    }, 7 * 100);
  });
}

saveTasksToStorage()
  .then((data) => {
    console.log(data);
  })
  .catch(() => {
    console.log("Error catch it");
  });
