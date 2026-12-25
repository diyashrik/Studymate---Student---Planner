
// Get subjects from Local Storage

function getSavedSubjects() {

    return JSON.parse(localStorage.getItem("mySubjects")) || [
        "Mathematics",
        "Python",
        "Computer Networks"
    ];

}


// Save subjects

function saveSubjectsList(subjectList) {

    localStorage.setItem(
        "mySubjects",
        JSON.stringify(subjectList)
    );

}


// Add Subject

function addSubject() {

    let input = document.getElementById("subjectInput");

    if (!input) return;

    let subjectName = input.value.trim();

    if (subjectName === "") {
        alert("Please enter a subject name!");
        return;
    }

    let subjectList = getSavedSubjects();

    subjectList.push(subjectName);

    saveSubjectsList(subjectList);

    input.value = "";

    displaySubjects();

}


// Display Subjects

function displaySubjects() {

    let subjectList = getSavedSubjects();

    let subjectContainer = document.getElementById("subjectList");

    let dashboardContainer = document.getElementById("dashboardSubjects");


    if (subjectContainer) {
        subjectContainer.innerHTML = "";
    }

    if (dashboardContainer) {
        dashboardContainer.innerHTML = "";
    }


    subjectList.forEach(function(subject, index) {

        // Dashboard Card

        if (dashboardContainer) {

            let dashboardCard = document.createElement("div");

            dashboardCard.className = "subject-card";

            let heading = document.createElement("h3");

            heading.textContent = subject;

            dashboardCard.appendChild(heading);

            dashboardContainer.appendChild(dashboardCard);

        }


        // My Subjects Card

        if (subjectContainer) {

            let card = document.createElement("div");

            card.className = "subject-card";

            let heading = document.createElement("h3");

            heading.textContent = subject;

            card.appendChild(heading);


            // Edit Button

            let editButton = document.createElement("button");

            editButton.textContent = "Edit";

            editButton.onclick = function() {

                let newName = prompt("Enter new subject name:", subject);

                if (newName === null) return;

                newName = newName.trim();

                if (newName === "") {
                    alert("Subject name cannot be empty!");
                    return;
                }

                let updatedList = getSavedSubjects();

                updatedList[index] = newName;

                saveSubjectsList(updatedList);

                displaySubjects();

            };


            // Delete Button

            let deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";

            deleteButton.onclick = function() {

                if (confirm("Are you sure you want to delete this subject?")) {

                    let updatedList = getSavedSubjects();

                    updatedList.splice(index, 1);

                    saveSubjectsList(updatedList);

                    displaySubjects();

                }

            };


            card.appendChild(editButton);

            card.appendChild(deleteButton);

            subjectContainer.appendChild(card);

        }

    });


    if (subjectList.length === 0) {

        if (dashboardContainer) {
            dashboardContainer.innerHTML = "<p>No subjects added yet.</p>";
        }

        if (subjectContainer) {
            subjectContainer.innerHTML = "<p>No subjects added yet.</p>";
        }

    }

}


// Load subjects when page opens

displaySubjects();
