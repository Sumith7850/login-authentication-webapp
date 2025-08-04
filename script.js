// In-memory user storage
const users = {};

// Clear the input fields
function clearFields() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

// Register function
function register() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("❌ Please fill in both username and password to register.");
    return;
  }

  if (users[user]) {
    alert("⚠️ Username already exists. Please use a different one.");
    clearFields();
    return;
  }

  users[user] = pass;
  alert("✅ Registered successfully! You can now log in.");
  clearFields();
}

// Login function
function login() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("❌ Please fill in both username and password.");
    return;
  }

  if (!users[user]) {
    alert("ℹ️ User not found. Please register first.");
    return;
  }

  if (users[user] === pass) {
    document.getElementById("form-section").style.display = "none";
    document.getElementById("secured-page").style.display = "block";
    document.getElementById("user-display").innerText = user;
  } else {
    alert("❌ Incorrect password. Try again.");
  }

  clearFields();
}

// Logout function
function logout() {
  document.getElementById("form-section").style.display = "block";
  document.getElementById("secured-page").style.display = "none";
}
