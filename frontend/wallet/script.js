document.addEventListener("DOMContentLoaded", function () {
  const amountInput = document.getElementById("amount");
  const descriptionInput = document.getElementById("description");
  const addTransactionBtn = document.getElementById("addTransaction");
  const transactionList = document.getElementById("transactionList");

  let transactions = [];

  addTransactionBtn.addEventListener("click", function () {
      const amount = amountInput.value.trim();
      const description = descriptionInput.value.trim();

      if (!amount || !description) {
          alert("لطفاً مقدار و توضیحات را وارد کنید.");
          return;
      }

      const formattedAmount = parseFloat(amount).toLocaleString("fa-IR", {
          style: "currency",
          currency: "IRR",
          minimumFractionDigits: 0
      });

      const transaction = {
          id: Date.now(),
          amount: formattedAmount,
          description: description
      };

      transactions.push(transaction);
      updateTransactionList();

      amountInput.value = "";
      descriptionInput.value = "";
  });

  function updateTransactionList() {
      transactionList.innerHTML = "";
      transactions.forEach(transaction => {
          const li = document.createElement("li");
          li.innerHTML = `
              <span>${transaction.description}</span>
              <span class="amount">${transaction.amount}</span>
          `;
          transactionList.appendChild(li);
      });
  }
});
