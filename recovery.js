
// Get tasks saved in Local Storage
function getRecoveryTasks() {
    return JSON.parse(localStorage.getItem("studyTasks")) || [];
}

// Display missed tasks
function displayMissedTasks() {

    let container = document.getElementById("missedTasks");

    if (!container) return;

    let tasks = getRecoveryTasks();

    container.innerHTML = "";

    // Get today's date without the time
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find overdue pending tasks
    let missedTasks = tasks
        .map(function(task, index) {
            return { ...task, originalIndex: index };
        })
        .filter(function(task) {

            if (!task.date || task.completed) {
                return false;
            }

            let dueDate = new Date(task.date + "T00:00:00");

            return dueDate < today;
        });

    if (missedTasks.length === 0) {
        container.innerHTML = "<p>No missed tasks. Great work!</p>";
        return;
    }

    missedTasks.forEach(function(task) {

        let card = document.createElement("div");
        card.className = "subject-card";

        let heading = document.createElement("h3");
        heading.textContent = task.text;

        let subject = document.createElement("p");
        subject.textContent = "Subject: " + (task.subject || "General");

        let oldDate = document.createElement("p");
        oldDate.textContent = "Previous Due Date: " + task.date;

        let dateInput = document.createElement("input");
        dateInput.type = "date";
        dateInput.min = today.toISOString().split("T")[0];

        let recoverButton = document.createElement("button");
        recoverButton.textContent = "Reschedule Task";

        recoverButton.onclick = function() {

            let newDate = dateInput.value;

            if (!newDate) {
                alert("Please select a new due date!");
                return;
            }

            if (newDate < dateInput.min) {
                alert("Please select today or a future date!");
                return;
            }

            let updatedTasks = getRecoveryTasks();

            updatedTasks[task.originalIndex].date = newDate;

            localStorage.setItem(
                "studyTasks",
                JSON.stringify(updatedTasks)
            );

            alert("Task rescheduled successfully!");

            displayMissedTasks();
        };

        card.appendChild(heading);
        card.appendChild(subject);
        card.appendChild(oldDate);
        card.appendChild(dateInput);
        card.appendChild(recoverButton);

        container.appendChild(card);

    });
}

// Start Missed Task Recovery
displayMissedTasks();
