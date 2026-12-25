
// Get tasks from Local Storage
function getAnalyticsTasks() {
    return JSON.parse(localStorage.getItem("studyTasks")) || [];
}

// Display Planned vs Actual Progress
function displayAnalytics() {

    let container = document.getElementById("analyticsDashboard");

    if (!container) return;

    let tasks = getAnalyticsTasks();

    // Calculate total planned tasks
    let plannedTasks = tasks.length;

    // Calculate completed tasks
    let completedTasks = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    // Calculate pending tasks
    let pendingTasks = plannedTasks - completedTasks;

    // Calculate completion percentage
    let completionRate = 0;

    if (plannedTasks > 0) {
        completionRate = Math.round(
            (completedTasks / plannedTasks) * 100
        );
    }

    // Display analytics
    container.innerHTML = `

        <div class="analytics-grid">

            <div class="analytics-card">
                <h3>Planned Tasks</h3>
                <h2>${plannedTasks}</h2>
            </div>

            <div class="analytics-card">
                <h3>Completed Tasks</h3>
                <h2>${completedTasks}</h2>
            </div>

            <div class="analytics-card">
                <h3>Pending Tasks</h3>
                <h2>${pendingTasks}</h2>
            </div>

            <div class="analytics-card">
                <h3>Completion Rate</h3>
                <h2>${completionRate}%</h2>
            </div>

        </div>

        <div class="analytics-progress">

            <h3>Overall Study Progress</h3>

            <div class="progress-bar">
                <div class="progress"
                     style="width: ${completionRate}%;">
                </div>
            </div>

            <p>${completedTasks} out of ${plannedTasks} tasks completed.</p>

        </div>
    `;
}

// Load analytics when page opens
displayAnalytics();