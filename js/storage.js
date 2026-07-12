const storageKeys = {

    salary: "cashflow_salary",

    expenses: "cashflow_expenses",

    currency: "cashflow_currency",

    darkMode: "cashflow_darkMode"

};

function saveSalaryData() {

    localStorage.setItem(

        storageKeys.salary,

        JSON.stringify(applicationState.totalSalary)

    );

}

function saveExpenseData() {

    localStorage.setItem(

        storageKeys.expenses,

        JSON.stringify(applicationState.expenseList)

    );

}

function saveCurrencyData() {

    localStorage.setItem(

        storageKeys.currency,

        applicationState.currency

    );

}

function saveDarkModePreference(isDarkModeEnabled) {

    localStorage.setItem(

        storageKeys.darkMode,

        JSON.stringify(isDarkModeEnabled)

    );

}
function loadApplicationData() {

    const savedSalary = localStorage.getItem(

        storageKeys.salary

    );

    if (savedSalary) {

        applicationState.totalSalary = JSON.parse(

            savedSalary

        );

    }

    const savedExpenses = localStorage.getItem(

        storageKeys.expenses

    );

    if (savedExpenses) {

        applicationState.expenseList = JSON.parse(

            savedExpenses

        );

    }

    const savedCurrency = localStorage.getItem(

        storageKeys.currency

    );

    if (savedCurrency) {

        applicationState.currency = savedCurrency;

    }

}

function clearApplicationData() {

    Object.values(storageKeys).forEach(

        key => localStorage.removeItem(key)

    );

}
