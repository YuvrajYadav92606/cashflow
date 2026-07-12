document.addEventListener(

    "DOMContentLoaded",

    initializeApplication

);


function initializeApplication() {

    loadApplicationData();

    calculateTotalExpenses();

    calculateRemainingBalance();

    createExpenseChart();

    refreshDashboard();

    initializeDarkMode();

     initializeDarkModeButton();


    initializeScrollButton();
     initializeResetButton();

    hideLoadingScreen();

}


function initializeDarkMode() {

    const savedDarkMode = localStorage.getItem(

        "cashflow_darkMode"

    );

    if (savedDarkMode === "true") {

        document.body.classList.add(

            "darkMode"

        );

    }

}
function initializeDarkModeButton() {

    const darkModeButton = document.getElementById(
        "darkModeButton"
    );


    darkModeButton.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "darkMode"
            );


            const isDarkMode =
                document.body.classList.contains(
                    "darkMode"
                );


            localStorage.setItem(
                "cashflow_darkMode",
                isDarkMode
            );

        }
    );

}


function initializeScrollButton() {

    const scrollButton = document.getElementById(

        "scrollTopButton"

    );


    window.addEventListener(

        "scroll",

        () => {

            if (window.scrollY > 300) {

                scrollButton.classList.add(

                    "show"

                );

            } else {

                scrollButton.classList.remove(

                    "show"

                );

            }

        }

    );


    scrollButton.addEventListener(

        "click",

        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    );

}


function hideLoadingScreen() {

    const loadingScreen = document.getElementById(

        "loadingScreen"

    );


    setTimeout(

        () => {

            loadingScreen.classList.add(

                "hidden"

            );

        },

        700

    );

}
function initializeResetButton() {

    const clearDataButton =
        document.getElementById(
            "clearDataButton"
        );

    clearDataButton.addEventListener(
        "click",
        resetApplicationData
    );

}
function resetApplicationData() {

    const confirmReset = confirm(
        "Are you sure you want to reset all CASHFLOW data?"
    );

    if (!confirmReset) {

        return;

    }

    clearApplicationData();

    applicationState.totalSalary = 0;

    applicationState.expenseList = [];

    applicationState.totalExpenses = 0;

    applicationState.remainingBalance = 0;

    applicationState.currency = "INR";

    refreshDashboard();

    if (applicationState.expenseChart) {

        applicationState.expenseChart.destroy();

    }

    createExpenseChart();

    showNotification(
        "Reset Complete",
        "All data has been removed successfully."
    );

}