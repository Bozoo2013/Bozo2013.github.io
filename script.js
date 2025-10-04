function addClass() {
  let day = document.getElementById("day").value;
  let subject = document.getElementById("subject").value;
  let time = document.getElementById("time").value;

  if(day && subject && time) {
    let table = document.getElementById("timetable");
    let row = table.insertRow(-1);

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = day;
    cell2.innerHTML = subject;
    cell3.innerHTML = time;

    document.getElementById("day").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("time").value = "";
  }
}
// Ask for notification permission
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}
function addClass() {
  let day = document.getElementById("day").value;
  let subject = document.getElementById("subject").value;
  let time = document.getElementById("time").value;

  if(day && subject && time) {
    let table = document.getElementById("timetable");
    let row = table.insertRow(-1);

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = day;
    cell2.innerHTML = subject;
    cell3.innerHTML = time;

    // Schedule notification
    scheduleNotification(subject, time);

    // Clear inputs
    document.getElementById("day").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("time").value = "";
  }
}

// Function to schedule a notification 5 minutes before
function scheduleNotification(subject, time) {
  let now = new Date();
  
  // Convert input like "8:00" into Date
  let parts = time.split(":");
  let classTime = new Date();
  classTime.setHours(parseInt(parts[0]), parseInt(parts[1]), 0, 0);

  // Subtract 5 minutes
  classTime.setMinutes(classTime.getMinutes() - 5);

  let delay = classTime.getTime() - now.getTime();

  if(delay > 0) {
    setTimeout(() => {
      new Notification("⏰ تذكير", {
        body: `المادة "${subject}" ستبدأ بعد 5 دقائق`
      });
    }, delay);
  }
}
