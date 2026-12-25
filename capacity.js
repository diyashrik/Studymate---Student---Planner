// Get saved daily capacity
function getDailyCapacity() {
    return JSON.parse(localStorage.getItem("dailyCapacity")) || [];
}

// Save daily capacity
function saveDailyCapacity(capacities) {
    localStorage.setItem(
        "dailyCapacity",
        JSON.stringify(capacities)
    );
}

// Save or update capacity
function saveCapacity() {

    let day = document.getElementById("capacityDay").value;

    let hours = Number(
        document.getElementById("capacityHours").value
    );

    if (!day || hours < 0.5 || hours > 24) {
        alert("Please select a day and enter hours between 0.5 and 24!");
        return;
    }

    let capacities = getDailyCapacity();

    // Check whether capacity already exists for this day
    let existingIndex = capacities.findIndex(function(item) {
        return item.day === day;
    });

    if (existingIndex >= 0) {
        capacities[existingIndex].hours = hours;
    } else {
        capacities.push({
            day: day,
            hours: hours
        });
    }

    saveDailyCapacity(capacities);

    document.getElementById("capacityDay").value = "";
    document.getElementById("capacityHours").value = "";

    displayCapacity();

    alert("Daily study capacity saved successfully!");
}

// Display saved capacity
function displayCapacity() {

    let container = document.getElementById("capacityList");

    if (!container) return;

    let capacities = getDailyCapacity();

    container.innerHTML = "";

    let days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    days.forEach(function(day) {

        let capacity = capacities.find(function(item) {
            return item.day === day;
        });

        if (capacity) {

            let card = document.createElement("div");
            card.className = "subject-card";

            let heading = document.createElement("h3");
            heading.textContent = day;

            let hoursText = document.createElement("p");
            hoursText.textContent =
                "Available Study Time: " + capacity.hours + " hours";

            card.appendChild(heading);
            card.appendChild(hoursText);

            container.appendChild(card);
        }
    });

    if (capacities.length === 0) {
        container.innerHTML = "<p>No study capacity added yet.</p>";
    }
}

// Start the feature
displayCapacity();