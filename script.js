function addTask() {
  const taskInput = document.getElementById("taskInput");
  const timeInput = document.getElementById("timeInput");

  const taskText = taskInput.value;
  const taskTime = new Date(timeInput.value).getTime();

  if (taskText === "" || !timeInput.value) {
    alert("Please enter task and time!");
    return;
  }

  const li = document.createElement("li");
  li.innerText = taskText + " (Reminder set)";

  document.getElementById("taskList").appendChild(li);

  // Reminder logic
  const now = new Date().getTime();
  const delay = taskTime - now;

  if (delay > 0) {
    setTimeout(() => {
      alert("Reminder: " + taskText);
    }, delay);
  }

  taskInput.value = "";
  timeInput.value = "";
}