
// =====================================
// 1. LOAD TASKS AND SUBJECTS
// =====================================

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

let subjects = JSON.parse(localStorage.getItem("mySubjects")) || [
    "Mathematics",
    "Python",
    "Computer Networks"
];


// =====================================
// 2. SAVE TASKS
// =====================================

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}


// =====================================
// 3. UPDATE TASK PROGRESS
// =====================================

function updateProgress() {

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let total = tasks.length;
    let pending = total - completed;

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }

    let progress = document.getElementById("progress");
    let totalTasks = document.getElementById("totalTasks");
    let completedTasks = document.getElementById("completedTasks");
    let pendingTasks = document.getElementById("pendingTasks");
    let progressBar = document.getElementById("progressBar");
    let percentageText = document.getElementById("percentage");

    if (progress) {
        progress.innerText = "Completed: " + completed + " / " + total;
    }

    if (totalTasks) {
        totalTasks.innerText = total;
    }

    if (completedTasks) {
        completedTasks.innerText = completed;
    }

    if (pendingTasks) {
        pendingTasks.innerText = pending;
    }

    if (progressBar) {
        progressBar.style.width = percentage + "%";
    }

    if (percentageText) {
        percentageText.innerText = percentage + "% Completed";
    }
}


// =====================================
// 4. LOAD SUBJECTS INTO DROPDOWN
// =====================================

function loadSubjects() {

    let subjectDropdown = document.getElementById("taskSubject");

    if (!subjectDropdown) return;

    subjectDropdown.innerHTML =
        '<option value="">Select Subject</option>';

    subjects.forEach(function(subject) {

        let option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        subjectDropdown.appendChild(option);

    });
}


// =====================================
// 5. ADD NEW TASK
// =====================================

function addTask() {

    let input = document.getElementById("taskInput");
    let dateInput = document.getElementById("taskDate");
    let subjectInput = document.getElementById("taskSubject");

    if (!input) return;

    let taskName = input.value.trim();

    let taskDate = dateInput ? dateInput.value : "";

    let taskSubject = subjectInput
        ? subjectInput.value
        : "General";

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    if (subjectInput && taskSubject === "") {
        alert("Please select a subject!");
        return;
    }

    tasks.push({
        text: taskName,
        subject: taskSubject,
        date: taskDate,
        completed: false
    });

    saveTasks();

    input.value = "";

    if (dateInput) dateInput.value = "";
    if (subjectInput) subjectInput.value = "";

    renderTasks();

    alert("Task added successfully!");
}


// =====================================
// 6. EDIT TASK
// =====================================

function editTask(index) {

    let newName = prompt(
        "Enter updated task name:",
        tasks[index].text
    );

    if (newName === null) return;

    newName = newName.trim();

    if (newName === "") {
        alert("Task name cannot be empty!");
        return;
    }

    tasks[index].text = newName;

    saveTasks();
    renderTasks();

    alert("Task updated successfully!");
}


// =====================================
// 7. DELETE TASK
// =====================================

function deleteTask(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}


// =====================================
// 8. DISPLAY TASKS
// =====================================

function renderTasks() {

    let taskList = document.getElementById("taskList");

    if (!taskList) {
        updateProgress();
        return;
    }

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks added yet.</p>";
    }

    tasks.forEach(function(task, index) {

        let newTask = document.createElement("div");

        newTask.className = "task-card";


        // Checkbox

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = function() {

            tasks[index].completed = checkbox.checked;

            saveTasks();
            renderTasks();
        };


        // Task Name

        let span = document.createElement("span");

        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }


        // Subject

        let subjectText = document.createElement("small");

        subjectText.textContent =
            "Subject: " + (task.subject || "General");


        // Due Date

        let dateText = document.createElement("small");

        dateText.textContent = task.date
            ? "Due: " + task.date
            : "No due date";


        // Edit Button

        let editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.onclick = function() {
            editTask(index);
        };


        // Delete Button

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteTask(index);
        };


        // Add elements to task card

        newTask.appendChild(checkbox);
        newTask.appendChild(span);
        newTask.appendChild(subjectText);
        newTask.appendChild(dateText);
        newTask.appendChild(editButton);
        newTask.appendChild(deleteButton);

        taskList.appendChild(newTask);

    });

    updateProgress();
}


// =====================================
// 9. DISPLAY TODAY'S DATE
// =====================================

let today = new Date();

let dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.innerText = today.toDateString();
}


// =====================================
// 10. INITIALIZE TASK PAGE
// =====================================

loadSubjects();
renderTasks();
