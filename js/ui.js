const dashboardElements = {

    salaryDisplay: document.getElementById("salaryDisplay"),

    expenseDisplay: document.getElementById("expenseDisplay"),

    remainingBalanceDisplay: document.getElementById("remainingBalanceDisplay"),

    transactionCountDisplay: document.getElementById("transactionCountDisplay"),

    highestExpenseDisplay: document.getElementById("highestExpenseDisplay"),

    averageExpenseDisplay: document.getElementById("averageExpenseDisplay"),

    expenseCountDisplay: document.getElementById("expenseCountDisplay"),

    savingRateDisplay: document.getElementById("savingRateDisplay"),

    expenseList: document.getElementById("expenseList"),

    warningBanner: document.getElementById("lowBalanceWarning"),

    notificationContainer: document.getElementById("notificationContainer")

};

function formatCurrency(amount) {

    const currencySymbols = {

        INR: "₹",

        USD: "$",

        EUR: "€",

        GBP: "£",

        JPY: "¥",

        AED: "د.إ",

        AUD: "A$",

        CAD: "C$",

        SGD: "S$"

    };

    const symbol = currencySymbols[applicationState.currency] || "₹";

    return `${symbol}${Number(amount).toFixed(2)}`;

}
function updateSummaryCards() {

    dashboardElements.salaryDisplay.textContent =

        formatCurrency(applicationState.totalSalary);

    dashboardElements.expenseDisplay.textContent =

        formatCurrency(applicationState.totalExpenses);

    dashboardElements.remainingBalanceDisplay.textContent =

        formatCurrency(applicationState.remainingBalance);

    dashboardElements.transactionCountDisplay.textContent =

        applicationState.expenseList.length;

}

function updateAnalyticsCards() {

    if (applicationState.expenseList.length === 0) {

        dashboardElements.highestExpenseDisplay.textContent = formatCurrency(0);

        dashboardElements.averageExpenseDisplay.textContent = formatCurrency(0);

        dashboardElements.expenseCountDisplay.textContent = "0";

        dashboardElements.savingRateDisplay.textContent = "0%";

        return;

    }

    const highestExpense = Math.max(

        ...applicationState.expenseList.map(

            expense => expense.amount

        )

    );

    const averageExpense =

        applicationState.totalExpenses /

        applicationState.expenseList.length;

    const savingRate =

        applicationState.totalSalary === 0

            ? 0

            : (

                applicationState.remainingBalance /

                applicationState.totalSalary

            ) * 100;

    dashboardElements.highestExpenseDisplay.textContent =

        formatCurrency(highestExpense);

    dashboardElements.averageExpenseDisplay.textContent =

        formatCurrency(averageExpense);

    dashboardElements.expenseCountDisplay.textContent =

        applicationState.expenseList.length;

    dashboardElements.savingRateDisplay.textContent =

        `${savingRate.toFixed(1)}%`;

}
function showNotification(title, message, type = "success") {

    const notification = document.createElement("div");

    notification.className = `notification ${type}`;

    notification.innerHTML = `

        <h4>${title}</h4>

        <p>${message}</p>

    `;

    dashboardElements.notificationContainer.appendChild(notification);

    setTimeout(() => {

        notification.remove();

    }, 3000);

}

function updateLowBalanceWarning() {

    if (applicationState.totalSalary === 0) {

        dashboardElements.warningBanner.classList.remove("showFlex");

        return;

    }

    const balancePercentage =

        (applicationState.remainingBalance /

            applicationState.totalSalary) * 100;

    if (balancePercentage <= 10) {

        dashboardElements.warningBanner.classList.add("showFlex");

    } else {

        dashboardElements.warningBanner.classList.remove("showFlex");

    }

}
