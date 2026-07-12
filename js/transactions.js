const salaryForm = document.getElementById("salaryForm");

const expenseForm = document.getElementById("expenseForm");

const salaryInput = document.getElementById("salaryInput");

const expenseNameInput = document.getElementById("expenseNameInput");

const expenseAmountInput = document.getElementById("expenseAmountInput");

const validationMessage = document.getElementById("validationMessage");

function showValidationMessage(message) {

    validationMessage.textContent = message;

}

function clearValidationMessage() {

    validationMessage.textContent = "";

}

function calculateTotalExpenses() {

    applicationState.totalExpenses = applicationState.expenseList.reduce(

        (totalAmount, expense) => totalAmount + expense.amount,

        0

    );

}

function calculateRemainingBalance() {

    applicationState.remainingBalance =

        applicationState.totalSalary -

        applicationState.totalExpenses;

}
function refreshDashboard() {

    calculateTotalExpenses();

    calculateRemainingBalance();

    updateSummaryCards();

    updateAnalyticsCards();

    updateExpenseList();

    updateLowBalanceWarning();

    updateExpenseChart();

}

function validateSalary(amount) {

    if (amount <= 0 || Number.isNaN(amount)) {

        showValidationMessage(

            "Please enter a valid salary."

        );

        return false;

    }

    return true;

}

function validateExpense(name, amount) {

    if (name.trim() === "") {

        showValidationMessage(

            "Expense name is required."

        );

        return false;

    }

    if (amount <= 0 || Number.isNaN(amount)) {

        showValidationMessage(

            "Expense amount must be greater than zero."

        );

        return false;

    }

    return true;

}
function saveSalary(event) {

    event.preventDefault();

    const enteredSalary = Number(

        salaryInput.value

    );

    if (!validateSalary(enteredSalary)) {

        return;

    }

    applicationState.totalSalary = enteredSalary;

    saveSalaryData();

    refreshDashboard();

    clearValidationMessage();

    salaryInput.value = "";

    showNotification(

        "Salary Updated",

        "Salary has been saved successfully."

    );

}
function addExpense(event) {

    event.preventDefault();

    const expenseName =

        expenseNameInput.value.trim();

    const expenseAmount = Number(

        expenseAmountInput.value

    );

    if (

        !validateExpense(

            expenseName,

            expenseAmount

        )

    ) {

        return;

    }

    const expense = {

        id: crypto.randomUUID(),

        name: expenseName,

        amount: expenseAmount,

        date: new Date().toLocaleDateString(

            "en-IN",

            {

                day: "2-digit",

                month: "short",

                year: "numeric"

            }

        ),

        createdAt: Date.now()

    };

    applicationState.expenseList.push(expense);

    saveExpenseData();

    refreshDashboard();

    clearValidationMessage();

    expenseForm.reset();

    showNotification(

        "Expense Added",

        `${expenseName} added successfully.`

    );

}
function getExpenseIcon(expenseName) {

    const normalizedName = expenseName.toLowerCase();

    if (normalizedName.includes("food")) return "🍔";

    if (normalizedName.includes("grocery")) return "🛒";

    if (normalizedName.includes("fuel")) return "⛽";

    if (normalizedName.includes("rent")) return "🏠";

    if (normalizedName.includes("shopping")) return "🛍";

    if (normalizedName.includes("travel")) return "✈";

    if (normalizedName.includes("electricity")) return "⚡";

    if (normalizedName.includes("internet")) return "🌐";

    if (normalizedName.includes("movie")) return "🎬";

    if (normalizedName.includes("game")) return "🎮";

    if (normalizedName.includes("health")) return "💊";

    if (normalizedName.includes("medical")) return "🏥";

    return "💸";

}

function deleteExpense(expenseId) {

    applicationState.expenseList =

        applicationState.expenseList.filter(

            expense => expense.id !== expenseId

        );

    saveExpenseData();

    refreshDashboard();

    showNotification(

        "Expense Deleted",

        "Expense removed successfully."

    );

}
function createExpenseCard(expense) {

    const expenseCard = document.createElement("div");

    expenseCard.className = "expenseItem";

    expenseCard.innerHTML = `

        <div class="expenseDetails">

            <h4 class="expenseName">

                ${getExpenseIcon(expense.name)} ${expense.name}

            </h4>

            <span class="expenseDate">

                ${expense.date}

            </span>

        </div>

        <div class="expenseActions">

            <span class="expenseAmount">

                ${formatCurrency(expense.amount)}

            </span>

            <button
                class="deleteExpenseButton"
                data-id="${expense.id}">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

    `;

    expenseCard

        .querySelector(".deleteExpenseButton")

        .addEventListener(

            "click",

            () => deleteExpense(expense.id)

        );

    return expenseCard;

}
function updateExpenseList() {

    dashboardElements.expenseList.innerHTML = "";

    if (

        applicationState.expenseList.length === 0

    ) {

        dashboardElements.expenseList.innerHTML = `

            <div class="emptyState">

                <i class="fa-solid fa-wallet"></i>

                <h3>

                    No Expenses Yet

                </h3>

                <p>

                    Add your first expense to begin tracking your finances.

                </p>

            </div>

        `;

        return;

    }

    const sortedExpenses =

        [...applicationState.expenseList]

        .sort(

            (firstExpense, secondExpense) =>

                secondExpense.createdAt -

                firstExpense.createdAt

        );

    sortedExpenses.forEach(

        expense =>

            dashboardElements.expenseList.appendChild(

                createExpenseCard(expense)

            )

    );

}
salaryForm.addEventListener(

    "submit",

    saveSalary

);

expenseForm.addEventListener(

    "submit",

    addExpense

);

refreshDashboard();