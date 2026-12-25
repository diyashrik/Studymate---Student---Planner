
// Get saved subjects
function getWeeklySubjects() {
    return JSON.parse(localStorage.getItem("mySubjects")) || [
        "Mathematics",
        "Python",
        "Computer Networks"
    ];
}

// Get saved schedules
function getWeeklySchedules() {
    return JSON.parse(localStorage.getItem("weeklySchedules")) || [];
}

// Save schedules
function saveWeeklySchedules(schedules) {
    localStorage.setItem(
        "weeklySchedules",
        JSON.stringify(schedules)
    );
}

// Load subjects into dropdown
function loadWeeklySubjects() {
    let dropdown = document.getElementById("studySubject");

    dropdown.innerHTML = '<option value="">Select Subject</option>';

    let subjects = getWeeklySubjects();

    subjects.forEach(function(subject) {
        let option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        dropdown.appendChild(option);
    });
}

// Add a study schedule
function addStudySchedule() {
    let day = document.getElementById("studyDay").value;
    let subject = document.getElementById("studySubject").value;
    let topic = document.getElementById("studyTopic").value.trim();
    let time = document.getElementById("studyTime").value;

    if (!day || !subject || !topic || !time) {
        alert("Please fill in all the fields!");
        return;
    }

    let schedules = getWeeklySchedules();

    schedules.push({
        day: day,
        subject: subject,
        topic: topic,
        time: time
    });

    saveWeeklySchedules(schedules);

    document.getElementById("studyTopic").value = "";
    document.getElementById("studyTime").value = "";

    displayWeeklySchedule();

    alert("Study schedule added successfully!");
}

// Delete a study schedule
function deleteStudySchedule(index) {
    let schedules = getWeeklySchedules();

    schedules.splice(index, 1);

    saveWeeklySchedules(schedules);

    displayWeeklySchedule();
}

// Display weekly schedule
function displayWeeklySchedule() {
    let container = document.getElementById("weeklySchedule");

    let schedules = getWeeklySchedules();

    container.innerHTML = "";

    if (schedules.length === 0) {
        container.innerHTML = "<p>No study schedules added yet.</p>";
        return;
    }

    let days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    days.forEach(function(day) {
        let daySchedules = schedules
            .map(function(item, index) {
                return { ...item, originalIndex: index };
            })
            .filter(function(item) {
                return item.day === day;
            });

        if (daySchedules.length > 0) {
            let heading = document.createElement("h3");
            heading.textContent = day;

            container.appendChild(heading);

            daySchedules.forEach(function(item) {
                let card = document.createElement("div");
                card.className = "subject-card";

                card.innerHTML = `
                    <h3>${item.topic}</h3>
                    <p>Subject: ${item.subject}</p>
                    <p>Time: ${item.time}</p>
                `;

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";

                deleteButton.onclick = function() {
                    deleteStudySchedule(item.originalIndex);
                };

                card.appendChild(deleteButton);
                container.appendChild(card);
            });
        }
    });
}

// Start the page
loadWeeklySubjects();
displayWeeklySchedule();
