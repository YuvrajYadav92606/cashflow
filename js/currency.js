const currencyModal = document.getElementById("currencyModal");

const openCurrencyButton = document.getElementById("currencyConverterButton");

const closeCurrencyButton = document.getElementById( "closeCurrencyModal");

const convertCurrencyButton = document.getElementById("convertCurrencyButton");

const swapCurrencyButton = document.getElementById("swapCurrencyButton");

const fromCurrencySelect = document.getElementById("fromCurrency");
const inputAmount = document.getElementById("currencyAmountInput");

const toCurrencySelect = document.getElementById("toCurrency");

const convertedAmountDisplay = document.getElementById("convertedAmountDisplay");

const exchangeRateDisplay = document.getElementById("exchangeRateDisplay");

const supportedCurrencies = [

    "INR",

    "USD",

    "EUR",

    "GBP",

    "JPY",

    "AUD",

    "CAD",

    "AED",

    "SGD"

];
function openCurrencyModal() {

    currencyModal.classList.add(

        "showFlex"

    );

}

function closeCurrencyModal() {

    currencyModal.classList.remove(

        "showFlex"

    );

}

function swapCurrencies() {

    const selectedCurrency =

        fromCurrencySelect.value;

    fromCurrencySelect.value =

        toCurrencySelect.value;

    toCurrencySelect.value =

        selectedCurrency;

}
async function convertDashboardCurrency() {

    const fromCurrency =

        fromCurrencySelect.value;

    const toCurrency =

        toCurrencySelect.value;

    if (fromCurrency === toCurrency) {

        showNotification(

            "Currency",

            "Both currencies are the same.",

            "warning"

        );

        return;

    }

    const response = await fetch(

    `https://open.er-api.com/v6/latest/${fromCurrency}`

);

    const exchangeData = await response.json();

    const exchangeRate =

        exchangeData.rates[toCurrency];

    applicationState.totalSalary *= exchangeRate;

    applicationState.expenseList.forEach(

        expense => {

            expense.amount *= exchangeRate;

        }

    );

    applicationState.currency = toCurrency;
        saveCurrencyData();

    saveSalaryData();

    saveExpenseData();

    refreshDashboard();

    convertedAmountDisplay.textContent =

       inputAmount.value*exchangeRate.toFixed(4);

    exchangeRateDisplay.textContent =

        `1 ${fromCurrency} = ${exchangeRate.toFixed(4)} ${toCurrency}`;

    showNotification(

        "Currency Updated",

        `Dashboard converted to ${toCurrency}.`

    );

}
if (openCurrencyButton) {

    openCurrencyButton.addEventListener(
        "click",
        openCurrencyModal
    );

}

if (closeCurrencyButton) {

    closeCurrencyButton.addEventListener(
        "click",
        closeCurrencyModal
    );

}

if (swapCurrencyButton) {

    swapCurrencyButton.addEventListener(
        "click",
        swapCurrencies
    );

}

if (convertCurrencyButton) {

    convertCurrencyButton.addEventListener(
        "click",
        convertDashboardCurrency
    );

}