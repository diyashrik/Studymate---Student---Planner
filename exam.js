
// Get exams from Local Storage
function getExams() {
    return JSON.parse(localStorage.getItem("studyExams")) || [];
}

// Save exams in Local Storage
function saveExams(exams) {
    localStorage.setItem("studyExams", JSON.stringify(exams));
}

// Add a new exam
function addExam() {

    let examName = document.getElementById("examName").value.trim();
    let examDate = document.getElementById("examDate").value;

    if (examName === "" || examDate === "") {
        alert("Please enter exam name and date!");
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let selectedDate = new Date(examDate + "T00:00:00");

    if (selectedDate < today) {
        alert("Please select today or a future date!");
        return;
    }

    let exams = getExams();

    exams.push({
        name: examName,
        date: examDate
    });

    saveExams(exams);

    document.getElementById("examName").value = "";
    document.getElementById("examDate").value = "";

    displayExams();
}

// Display exams and countdown
function displayExams() {

    let examList = document.getElementById("examList");

    if (!examList) return;

    let exams = getExams();

    examList.innerHTML = "";

    if (exams.length === 0) {
        examList.innerHTML = "<p>No upcoming exams added.</p>";
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    exams.sort(function(a, b) {
        return new Date(a.date) - new Date(b.date);
    });

    exams.forEach(function(exam, index) {

        let examDate = new Date(exam.date + "T00:00:00");

        let difference = examDate - today;

        let daysLeft = Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

        let card = document.createElement("div");
        card.className = "subject-card";

        let heading = document.createElement("h3");
        heading.textContent = exam.name;

        let date = document.createElement("p");
        date.textContent = "Exam Date: " + exam.date;

        let countdown = document.createElement("h3");

        if (daysLeft === 0) {
            countdown.textContent = "Exam is Today!";
        } else {
            countdown.textContent = daysLeft + " days remaining";
        }

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteExam(index);
        };

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(countdown);
        card.appendChild(deleteButton);

        examList.appendChild(card);

    });
}

// Delete an exam
function deleteExam(index) {

    let exams = getExams();

    exams.splice(index, 1);

    saveExams(exams);

    displayExams();
}

// Display saved exams when page loads
displayExams();
