
function showWelcome() {
  alert("Welcome to my website!");
}

function showHide() {
  var info = document.getElementById("moreInfo");

  if (info.style.display == "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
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

