
// Get saved subjects
function getSubjects() {
    return JSON.parse(localStorage.getItem("mySubjects")) || [
        "Mathematics",
        "Python",
        "Computer Networks"
    ];
}

// Get saved topics
function getTopics() {
    return JSON.parse(localStorage.getItem("studyTopics")) || [];
}

// Save topics
function saveTopics(topics) {
    localStorage.setItem("studyTopics", JSON.stringify(topics));
}

// Load subjects into dropdown
function loadSubjects() {
    let dropdown = document.getElementById("topicSubject");

    if (!dropdown) return;

    dropdown.innerHTML = '<option value="">Select Subject</option>';

    let subjects = getSubjects();

    subjects.forEach(function(subject) {
        let option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        dropdown.appendChild(option);
    });
}

// Add a new topic
function addTopic() {
    let subject = document.getElementById("topicSubject").value;
    let topicName = document.getElementById("topicName").value.trim();
    let prerequisite = document.getElementById("prerequisite").value.trim();

    if (subject === "" || topicName === "") {
        alert("Please select a subject and enter a topic name!");
        return;
    }

    let topics = getTopics();

    let exists = topics.some(function(topic) {
        return topic.subject === subject &&
               topic.name.toLowerCase() === topicName.toLowerCase();
    });

    if (exists) {
        alert("This topic already exists!");
        return;
    }

    if (prerequisite.toLowerCase() === topicName.toLowerCase()) {
        alert("A topic cannot be its own prerequisite!");
        return;
    }

    if (prerequisite !== "") {
        let prerequisiteExists = topics.some(function(topic) {
            return topic.subject === subject &&
                   topic.name.toLowerCase() === prerequisite.toLowerCase();
        });

        if (!prerequisiteExists) {
            alert("Please add the prerequisite topic first!");
            return;
        }
    }

    topics.push({
        subject: subject,
        name: topicName,
        prerequisite: prerequisite,
        completed: false
    });

    saveTopics(topics);

    document.getElementById("topicName").value = "";
    document.getElementById("prerequisite").value = "";

    displayTopics();

    alert("Topic added successfully!");
}

// Display saved topics
function displayTopics() {
    let container = document.getElementById("topicList");

    if (!container) return;

    let topics = getTopics();

    container.innerHTML = "";

    if (topics.length === 0) {
        container.innerHTML = "<p>No topics added yet.</p>";
        return;
    }

    topics.forEach(function(topic) {
        let card = document.createElement("div");
        card.className = "subject-card";

        let heading = document.createElement("h3");
        heading.textContent = topic.name;

        let subjectText = document.createElement("p");
        subjectText.textContent = "Subject: " + topic.subject;

        let prerequisiteText = document.createElement("p");
        prerequisiteText.textContent =
            topic.prerequisite
                ? "Learn after: " + topic.prerequisite
                : "No prerequisite";

        let statusText = document.createElement("p");
        statusText.textContent = topic.completed
            ? "Completed"
            : "Pending";
            let completeButton = document.createElement("button");

completeButton.textContent = topic.completed
    ? "Mark as Pending"
    : "Mark as Completed";

completeButton.onclick = function() {
    let updatedTopics = getTopics();

    let selectedTopic = updatedTopics.find(function(item) {
        return item.subject === topic.subject &&
               item.name === topic.name;
    });

    selectedTopic.completed = !selectedTopic.completed;

    saveTopics(updatedTopics);
    displayTopics();
};

        card.appendChild(heading);
        card.appendChild(subjectText);
        card.appendChild(prerequisiteText);
        card.appendChild(statusText);
        card.appendChild(completeButton);

        container.appendChild(card);
    });
}

// Start the page
loadSubjects();
displayTopics();
