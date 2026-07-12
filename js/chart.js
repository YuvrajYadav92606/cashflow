const expenseChartCanvas = document.getElementById("expenseChart");

function createExpenseChart() {

    if (!expenseChartCanvas) {

        return;

    }

    if (applicationState.expenseChart) {

        applicationState.expenseChart.destroy();

    }

    applicationState.expenseChart = new Chart(

        expenseChartCanvas,

        {

            type: "doughnut",

            data: {

                labels: [

                    "Expenses",

                    "Remaining Balance"

                ],

                datasets: [

                    {

                        data: [

                            0,

                            0

                        ],

                        backgroundColor: [

                            "#ef4444",

                            "#10b981"

                        ],

                        borderColor: [

                            "#ffffff",

                            "#ffffff"

                        ],

                        borderWidth: 2,

                        hoverOffset: 12

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,
                
                cutout: "65%",

                plugins: {

                    legend: {

                        position: "bottom",

                        labels: {

                            font: {

                                size: 14

                            },

                            padding: 20

                        }

                    },

                    tooltip: {

                        callbacks: {

                            label(context) {

                                return `${context.label}: ${formatCurrency(context.raw)}`;

                            }

                        }

                    }

                }

            }

        }

    );

}

function updateExpenseChart() {

    if (!applicationState.expenseChart) {

        createExpenseChart();

    }

    applicationState.expenseChart.data.datasets[0].data = [

        applicationState.totalExpenses,

        Math.max(

            applicationState.remainingBalance,

            0

        )

    ];

    applicationState.expenseChart.update();

}