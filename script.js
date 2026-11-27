
function showWelcome() {
  alert("Welcome to my website!");
}

function showHide() {
  var info = document.getElementById("moreInfo");
  var button;

  if (info.style.display == "none") {
    info.style.display = "block";
    button = document.getElementById("infoButton");
    if (button != null) {
      button.innerHTML = "Hide information";
    }
  } else {
    info.style.display = "none";
    button = document.getElementById("infoButton");
    if (button != null) {
      button.innerHTML = "Show more information";
    }
  }
}

function toggleTheme() {
  if (document.body.className == "light-theme") {
    document.body.className = "";
  } else {
    document.body.className = "light-theme";
  }
}

function updateCurrentDate() {
  var date = document.getElementById("currentDate");
  if (date != null) {
    date.innerHTML = new Date().toDateString();
  }
}

function updateMessageCount() {
  var message = document.getElementById("message");
  var count = document.getElementById("messageCount");
  if (message != null && count != null) {
    count.innerHTML = message.value.length;
  }
}

function submitForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name == "" || email == "" || message == "") {
    alert("Please fill in all fields.");
  } else {
    alert("Thank you, " + name + ". Your message is ready to send.");
  }

  return false;
}

