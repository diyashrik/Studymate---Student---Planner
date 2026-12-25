
// Get saved tasks from Local Storage

let savedTasks = JSON.parse(localStorage.getItem("studyTasks")) || [];


// Get saved subjects from Local Storage

let savedSubjects = JSON.parse(localStorage.getItem("mySubjects")) || [];


// Display Subject-wise Progress

function displaySubjectProgress() {

    let container = document.getElementById("subjectProgressList");

    if (!container) return;

    container.innerHTML = "";


    // Check whether subjects are available

    if (savedSubjects.length === 0) {

        container.innerHTML = "<p>No subjects added yet.</p>";

        return;

    }


    // Calculate progress for each subject

    savedSubjects.forEach(function(subject) {

        let total = savedTasks.filter(function(task) {
            return task.subject === subject;
        }).length;


        let completed = savedTasks.filter(function(task) {
            return task.subject === subject && task.completed;
        }).length;


        let pending = total - completed;


        let percentage = 0;

        if (total > 0) {
            percentage = Math.round((completed / total) * 100);
        }


        // Create Subject Card

        let card = document.createElement("div");

        card.className = "subject-progress-card";


        // Subject Name

        let heading = document.createElement("h3");

        heading.textContent = subject;


        // Task Details

        let details = document.createElement("p");

        details.textContent =
            "Completed: " + completed +
            " | Pending: " + pending +
            " | Total: " + total;


        // Progress Bar Container

        let progressContainer = document.createElement("div");

        progressContainer.className = "progress-container";


        // Progress Bar

        let progressBar = document.createElement("div");

        progressBar.className = "subject-progress-bar";

        progressBar.style.width = percentage + "%";


        // Percentage Text

        let percentageText = document.createElement("p");

        percentageText.textContent = percentage + "% Completed";


        // Add Elements

        progressContainer.appendChild(progressBar);

        card.appendChild(heading);

        card.appendChild(details);

        card.appendChild(progressContainer);

        card.appendChild(percentageText);


        container.appendChild(card);

    });

}


// Run Function

displaySubjectProgress();
