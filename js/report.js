const downloadReportButton = document.getElementById(

    "downloadReportButton"

);

function downloadFinancialReport() {

    const {

        jsPDF

    } = window.jspdf;

    const report = new jsPDF();

    let currentLine = 20;

    report.setFont(

        "helvetica",

        "bold"

    );

    report.setFontSize(22);

    report.text(

        "CASHFLOW Financial Report",

        20,

        currentLine

    );

    currentLine += 15;
        report.setFont(

        "helvetica",

        "normal"

    );

    report.setFontSize(12);

    report.text(

        `Salary : ${formatCurrency(applicationState.totalSalary)}`,

        20,

        currentLine

    );

    currentLine += 10;

    report.text(

        `Expenses : ${formatCurrency(applicationState.totalExpenses)}`,

        20,

        currentLine

    );

    currentLine += 10;

    report.text(

        `Remaining Balance : ${formatCurrency(applicationState.remainingBalance)}`,

        20,

        currentLine

    );

    currentLine += 15;

    report.setFont(

        "helvetica",

        "bold"

    );

    report.text(

        "Expense History",

        20,

        currentLine

    );

    currentLine += 10;
        applicationState.expenseList.forEach(

        expense => {

            report.setFont(

                "helvetica",

                "normal"

            );

            report.text(

                `${expense.date}   ${expense.name}   ${formatCurrency(expense.amount)}`,

                20,

                currentLine

            );

            currentLine += 8;

            if (currentLine > 270) {

                report.addPage();

                currentLine = 20;

            }

        }

    );

    report.save(

        "CASHFLOW_Report.pdf"

    );

    showNotification(

        "Report Downloaded",

        "PDF downloaded successfully."

    );

}

downloadReportButton.addEventListener(

    "click",

    downloadFinancialReport

);