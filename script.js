let balance = 50000;
let pin = "1234";
let attempts = 3;
let history = [];

// Check PIN
function checkPIN() {
  let input = document.getElementById("pin-input").value;
  let msg = document.getElementById("pin-message");

  if (input === pin) {
    document.getElementById("pin-screen").style.display = "none";
    document.getElementById("atm-screen").style.display = "block";
  } else {
    attempts--;
    if (attempts > 0) {
      msg.textContent = `❌ Wrong PIN. Attempts left: ${attempts}`;
    } else {
      msg.textContent = "❌ Card Blocked. Please contact bank.";
      document.querySelector("button").disabled = true;
    }
  }
}

// Deposit
function deposit() {
  let amount = parseInt(document.getElementById("amount").value);
  if (amount > 0) {
    balance += amount;
    history.push(`+ ₹${amount} | Balance: ₹${balance}`);
    updateMessage(`✅ Deposited ₹${amount}`);
    updateBalance();
  } else {
    updateMessage("❌ Enter valid amount");
  }
}

// Withdraw
function withdraw() {
  let amount = parseInt(document.getElementById("amount").value);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    history.push(`- ₹${amount} | Balance: ₹${balance}`);
    updateMessage(`✅ Withdrawn ₹${amount}`);
    updateBalance();
  } else {
    updateMessage("❌ Insufficient Balance or Invalid Amount");
  }
}

// Check Balance
function checkBalance() {
  updateMessage(`💰 Current Balance: ₹${balance}`);
}

// Show History
function showHistory() {
  let historyDiv = document.getElementById("history");
  let list = document.getElementById("history-list");
  historyDiv.style.display = "block";
  list.innerHTML = "";
  history.slice(-5).forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

// Update Balance on screen
function updateBalance() {
  document.getElementById("balance").textContent = balance;
}

// Update Message
function updateMessage(msg) {
  document.getElementById("message").textContent = msg;
}

// Logout
function logout() {
  document.getElementById("atm-screen").style.display = "none";
  document.getElementById("pin-screen").style.display = "block";
  document.getElementById("pin-input").value = "";
  attempts = 3;
}
