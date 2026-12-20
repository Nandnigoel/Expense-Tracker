const form = document.getElementById("form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const errorMsg = document.getElementById("error-msg");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

const emptyMsg = document.getElementById("empty-msg");
const listEl = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const saveTransactions = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};

const updateSummary = () => {
    const income = transactions
        .filter((t) => t.type === "Income")
        .reduce((total, t) => total + t.amount, 0);

    const expense = transactions
        .filter((t) => t.type === "Expense")
        .reduce((total, t) => total + t.amount, 0);

    const balance = income - expense;

    balanceEl.textContent = `₹${balance.toFixed(2)}`;
    incomeEl.textContent = `+₹${income.toFixed(2)}`;
    expenseEl.textContent = `-₹${expense.toFixed(2)}`;
};

const renderTransactions = () => {
    listEl.innerHTML = "";

    emptyMsg.style.display = transactions.length === 0 ? "block" : "none";

    transactions.forEach(({ id, desc, amount, type, category, date }) => {
        const li = document.createElement("li");
        li.classList.add("transaction-item", type.toLowerCase());

        const sign = type === "Income" ? "+" : "-";
        const colorClass = type === "Income" ? "green" : "red";

        li.innerHTML = `
            <div class="details">
                <strong>${desc}</strong>
                <small>${category} • ${date}</small>
            </div>
            <div class="actions">
                <span class="${colorClass}">${sign}₹${amount.toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteTransaction(${id})" aria-label="Delete">✕</button>
            </div>
        `;

        listEl.appendChild(li);
    });
};

const deleteTransaction = (id) => {
    transactions = transactions.filter((t) => t.id !== id);
    saveTransactions();
    init();
};

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const desc = descInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!desc || !type || !category || !date || isNaN(amount) || amount <= 0) {
        errorMsg.textContent = "Please fill all fields and enter a positive amount!";
        return;
    }

    errorMsg.textContent = "";

    const newTransaction = {
        id: Date.now(),
        desc,
        amount,
        type,
        category,
        date
    };

    transactions.push(newTransaction);
    saveTransactions();
    init();
    form.reset();
});

const init = () => {
    renderTransactions();
    updateSummary();
};

init();