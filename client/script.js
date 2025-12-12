// Fetch existing events from the backend
fetch("http://127.0.0.1:5000/events")
    .then(response => response.json())
    .then(events => {
        events.forEach(renderEvent);
    })
    .catch(error => console.error("Error fetching events:", error));

// Handle form submission
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();

    const titleInput = document.querySelector("#title");
    const title = titleInput.value.trim();

    if (!title) {
        alert("Please enter an event title.");
        return;
    }

    fetch("http://127.0.0.1:5000/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    })
        .then(response => response.json())
        .then(newEvent => {
            renderEvent(newEvent);
            titleInput.value = ""; // clear the input field
        })
        .catch(error => console.error("Error adding event:", error));
});

// Function to display an event in the list
function renderEvent(event) {
    const li = document.createElement("li");
    li.textContent = event.title;
    document.querySelector("#event-list").appendChild(li);
}
