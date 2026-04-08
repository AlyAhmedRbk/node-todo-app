function deleteTask(id) {
  fetch(`/tasks/${id}`, { method: "DELETE" })
    .then(() => location.reload());
}

function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === "completed" ? "pending" : "completed";

  fetch(`/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  }).then(() => location.reload());
}

function filterTasks(status) {
  document.querySelectorAll(".task-card").forEach(card => {
    card.style.display =
      status === "all" || card.dataset.status === status
        ? "block"
        : "none";
  });
}

function searchTasks() {
  const input = document.getElementById("search").value.toLowerCase();

  document.querySelectorAll(".task-card").forEach(card => {
    const title = card.innerText.toLowerCase();
    card.style.display = title.includes(input) ? "block" : "none";
  });
}