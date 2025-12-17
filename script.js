let alarmTimeout;
let currentAlarmText = '';

function postUpdate() {
  const type = document.getElementById("postType").value;
  const title = document.getElementById("postTitle").value;
  const dueInput = document.getElementById("dueDate").value;

  if (!title || !dueInput) {
    alert("Please fill all fields");
    return;
  }

  const due = new Date(dueInput);

  const li = document.createElement("li");
  li.className = "list-group-item";

  li.innerHTML = `
    <div class="d-flex justify-content-between align-items-start">
      <div>
        <span class="badge bg-secondary">${type}</span>
        <h6 class="mt-1">${title}</h6>
        <small>Due: ${due.toLocaleString()}</small>
      </div>
      <button class="btn btn-sm btn-outline-success"
        onclick="setReminder('${title}','${due}')">
        Set Reminder
      </button>
    </div>
  `;

  document.getElementById("postList").appendChild(li);
  document.getElementById("postTitle").value = "";
}

function setReminder(text, due) {
  const option = prompt(
    "Set reminder:\n1 = 1 Day Before\n2 = 3 Hours Before\n3 = Custom (minutes before)"
  );

  const dueDate = new Date(due);
  let reminderTime;

  if (option === "1") {
    reminderTime = new Date(dueDate - 24 * 60 * 60 * 1000);
  } else if (option === "2") {
    reminderTime = new Date(dueDate - 3 * 60 * 60 * 1000);
  } else if (option === "3") {
    const mins = prompt("Enter minutes before due time");
    reminderTime = new Date(dueDate - mins * 60000);
  } else {
    return;
  }

  const delay = reminderTime - new Date();
  if (delay <= 0) {
    alert("Reminder time already passed");
    return;
  }

  currentAlarmText = text;
  alarmTimeout = setTimeout(triggerAlarm, delay);
  alert("Reminder set successfully");
}

function triggerAlarm() {
  document.getElementById("alarmText").innerText = currentAlarmText;
  const alarm = document.getElementById("alarmScreen");
  alarm.style.display = "flex";
}

function snoozeAlarm() {
  document.getElementById("alarmScreen").style.display = "none";
  alarmTimeout = setTimeout(triggerAlarm, 5 * 60 * 1000);
}


