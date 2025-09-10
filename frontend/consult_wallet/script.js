let balance = 0;
const balanceDisplay = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

function addFunds() {
    const amount = parseInt(document.getElementById("amount").value);
    if (!amount || amount <= 0) {
        alert("لطفاً مقدار معتبر وارد کنید!");
        return;
    }
    
    balance += amount;
    updateBalance();
    addTransaction(`+${amount} ریال`, "green");
}

function withdrawFunds() {
    const amount = parseInt(document.getElementById("amount").value);
    if (!amount || amount <= 0) {
        alert("لطفاً مقدار معتبر وارد کنید!");
        return;
    }
    
    if (amount > balance) {
        alert("موجودی کافی نیست!");
        return;
    }
    
    balance -= amount;
    updateBalance();
    addTransaction(`-${amount} ریال`, "red");
}

function updateBalance() {
    balanceDisplay.innerText = balance.toLocaleString() + " ریال";
}

function addTransaction(text, color) {
    const li = document.createElement("li");
    li.innerText = text;
    li.style.color = color;
    transactionList.appendChild(li);
}
